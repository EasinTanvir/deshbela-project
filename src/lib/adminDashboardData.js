import { and, count, desc, eq, gt, sql } from "drizzle-orm";
import { db } from "@/db";
import { articleAuthors, articles, bookmarks, comments, reactions, reporterProfiles, users } from "@/db/schema";
import { getArticleCounts } from "@/lib/adminArticleData";
import { publishDueArticles } from "@/lib/articleHelpers";
import { viewsOf } from "@/algorithm/payoutViews";
import { earningFor } from "@/lib/earnings";
import { getEarningMarks } from "@/lib/earningsData";
import { getAdvertiserInquiries, getContactMessages } from "@/lib/messageData";
import { getReviewQueue } from "@/lib/reviewData";

async function latestComments() {
  const rows = await db
    .select({ comment: comments, readerName: users.name, article: articles })
    .from(comments)
    .leftJoin(users, eq(users.id, comments.userId))
    .leftJoin(articles, eq(articles.id, comments.articleId))
    .orderBy(desc(comments.createdAt))
    .limit(5);

  return rows.map(({ comment, readerName, article }) => ({
    ...comment,
    readerName: readerName || "Reader",
    articleTitle: article ? article.title : "Deleted article",
    articleSlug: article && article.status === "PUBLISHED" ? article.slug : null,
  }));
}

async function latestMessages() {
  const [inquiries, messages] = await Promise.all([getAdvertiserInquiries(), getContactMessages()]);

  const combined = [
    ...inquiries.map((item) => ({ id: item.id, kind: "Advertiser", from: item.name, title: item.message, isNew: item.status === "NEW", createdAt: item.createdAt })),
    ...messages.map((item) => ({ id: item.id, kind: "Contact", from: item.name, title: item.subject, isNew: false, createdAt: item.createdAt })),
  ];

  return combined.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);
}

async function getPeopleCounts() {
  const rows = await db.select({ roleId: users.roleId, total: count() }).from(users).groupBy(users.roleId);
  const byRole = (roleId) => (rows.find((row) => row.roleId === roleId) || { total: 0 }).total;

  const [monetized] = await db
    .select({ total: count() })
    .from(reporterProfiles)
    .innerJoin(users, eq(users.id, reporterProfiles.userId))
    .where(and(eq(users.roleId, "role-reporter"), gt(reporterProfiles.payAmount, 0)));

  const authors = byRole("role-reporter");

  return {
    users: rows.reduce((sum, row) => sum + row.total, 0),
    authors,
    editors: byRole("role-editor"),
    regularAuthors: authors - monetized.total,
    monetizedAuthors: monetized.total,
  };
}

async function countsByArticle(table, where) {
  const rows = await db
    .select({ articleId: table.articleId, total: sql`count(*)`.mapWith(Number) })
    .from(table)
    .where(where)
    .groupBy(table.articleId);
  return new Map(rows.map((row) => [row.articleId, row.total]));
}

async function getPublishedPosts() {
  const [rows, payRows, reactionTotals, commentTotals, bookmarkTotals, marks] = await Promise.all([
    db.select().from(articles).where(eq(articles.status, "PUBLISHED")),
    db
      .select({ articleId: articleAuthors.articleId, userId: articleAuthors.userId, payAmount: reporterProfiles.payAmount, payViews: reporterProfiles.payViews })
      .from(articleAuthors)
      .leftJoin(reporterProfiles, eq(reporterProfiles.userId, articleAuthors.userId)),
    countsByArticle(reactions),
    countsByArticle(comments, eq(comments.status, "APPROVED")),
    countsByArticle(bookmarks),
    getEarningMarks(),
  ]);

  return rows.map((article) => {
    const earned = payRows
      .filter((row) => row.articleId === article.id)
      .reduce((sum, row) => sum + earningFor(viewsOf(article.viewCount, marks.get(`${row.userId}:${article.id}`)).countedViews, row.payAmount, row.payViews), 0);
    const reactionCount = reactionTotals.get(article.id) || 0;
    const commentCount = commentTotals.get(article.id) || 0;
    const bookmarkCount = bookmarkTotals.get(article.id) || 0;

    return {
      id: article.id,
      title: article.title,
      slug: article.slug,
      views: article.viewCount,
      earned: Math.round(earned * 100) / 100,
      reactions: reactionCount,
      comments: commentCount,
      bookmarks: bookmarkCount,
      engagement: reactionCount + commentCount + bookmarkCount,
      publishedAt: article.publishedAt,
    };
  });
}

function topFive(posts, field) {
  return [...posts].sort((a, b) => b[field] - a[field] || new Date(b.publishedAt) - new Date(a.publishedAt)).slice(0, 5);
}

export async function getDashboard(includeMessages) {
  await publishDueArticles();
  const [counts, queue, recentComments, people, posts] = await Promise.all([
    getArticleCounts(),
    getReviewQueue(),
    latestComments(),
    getPeopleCounts(),
    getPublishedPosts(),
  ]);

  return {
    counts,
    people,
    topByViews: topFive(posts, "views"),
    topByEarnings: topFive(posts, "earned"),
    topByEngagement: topFive(posts, "engagement"),
    recentPosts: [...posts].sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt)).slice(0, 5),
    queue: queue.slice(0, 5),
    comments: recentComments,
    messages: includeMessages ? await latestMessages() : null,
  };
}
