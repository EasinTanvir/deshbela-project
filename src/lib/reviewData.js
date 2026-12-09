import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { articleAuthors, articles, editorialReviews, users } from "@/db/schema";
import { queryArticles } from "@/lib/articleHelpers";
import { reviewsFor } from "@/lib/adminArticleData";
import nextId from "@/lib/nextId";

async function authorNames(articleId) {
  const rows = await db
    .select({ name: users.name })
    .from(articleAuthors)
    .innerJoin(users, eq(users.id, articleAuthors.userId))
    .where(eq(articleAuthors.articleId, articleId))
    .orderBy(asc(articleAuthors.position));
  return rows.map((row) => row.name);
}

export async function getReviewQueue() {
  const queue = await queryArticles({ where: eq(articles.status, "IN_REVIEW"), orderBy: [asc(articles.updatedAt)] });
  return Promise.all(queue.map(async (article) => ({ ...article, authorNames: await authorNames(article.id) })));
}

export async function getArticleForReview(articleId) {
  const [article] = await queryArticles({ where: eq(articles.id, articleId), limit: 1 });
  if (!article) return null;

  return { ...article, authorNames: await authorNames(articleId), reviews: await reviewsFor(articleId) };
}

export async function saveReview({ articleId, editorId, decision, comment, scheduledAt }, now) {
  const [article] = await db.select().from(articles).where(eq(articles.id, articleId)).limit(1);
  if (!article || article.status !== "IN_REVIEW") return false;

  await db.insert(editorialReviews).values({
    id: await nextId(editorialReviews, "review"),
    articleId,
    editorId,
    decision,
    comment: comment || null,
    reviewedAt: now,
  });

  let changes;
  if (decision === "REJECTED") {
    changes = { status: "REJECTED", updatedAt: now };
  } else if (scheduledAt) {
    changes = { status: "SCHEDULED", scheduledAt, updatedAt: now };
  } else {
    changes = { status: "PUBLISHED", scheduledAt: null, publishedAt: now, updatedAt: now };
  }
  await db.update(articles).set(changes).where(eq(articles.id, articleId));

  return true;
}
