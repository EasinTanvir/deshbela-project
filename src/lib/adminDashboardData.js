import { and, count, desc, eq, gt } from "drizzle-orm";
import { db } from "@/db";
import { articles, comments, reporterProfiles, users } from "@/db/schema";
import { getArticleCounts } from "@/lib/adminArticleData";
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

export async function getDashboard(includeMessages) {
  const [counts, queue, recentComments, people] = await Promise.all([
    getArticleCounts(),
    getReviewQueue(),
    latestComments(),
    getPeopleCounts(),
  ]);

  return {
    counts,
    people,
    queue: queue.slice(0, 5),
    comments: recentComments,
    messages: includeMessages ? await latestMessages() : null,
  };
}
