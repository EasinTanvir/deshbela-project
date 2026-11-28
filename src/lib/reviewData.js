import articleAuthors from "@/data/articleAuthors";
import articles from "@/data/articles";
import editorialReviews from "@/data/editorialReviews";
import users from "@/data/users";
import { reviewsFor } from "@/lib/adminArticleData";
import { withCategory } from "@/lib/articleHelpers";
import nextId from "@/lib/nextId";

function authorNames(articleId) {
  return articleAuthors
    .filter((link) => link.articleId === articleId)
    .sort((a, b) => a.position - b.position)
    .map((link) => users.find((user) => user.id === link.userId))
    .filter(Boolean)
    .map((user) => user.name);
}

export async function getReviewQueue() {
  return articles
    .filter((article) => article.status === "IN_REVIEW")
    .map((article) => ({ ...withCategory(article), authorNames: authorNames(article.id) }))
    .sort((a, b) => new Date(a.updatedAt) - new Date(b.updatedAt));
}

export async function getArticleForReview(articleId) {
  const article = articles.find((item) => item.id === articleId);
  if (!article) return null;

  return { ...withCategory(article), authorNames: authorNames(articleId), reviews: reviewsFor(articleId) };
}

export async function saveReview({ articleId, editorId, decision, comment, scheduledAt }, now) {
  const article = articles.find((item) => item.id === articleId);
  if (!article || article.status !== "IN_REVIEW") return false;

  editorialReviews.push({
    id: nextId(editorialReviews, "review"),
    articleId,
    editorId,
    decision,
    comment: comment || null,
    reviewedAt: now,
  });

  if (decision === "REJECTED") {
    Object.assign(article, { status: "REJECTED", updatedAt: now });
  } else if (scheduledAt) {
    Object.assign(article, { status: "SCHEDULED", scheduledAt, updatedAt: now });
  } else {
    Object.assign(article, { status: "PUBLISHED", scheduledAt: null, publishedAt: now, updatedAt: now });
  }

  return true;
}
