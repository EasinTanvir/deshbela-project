import { and, desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { articleAuthors, articles, comments, reactions, users } from "@/db/schema";
import nextId from "@/lib/nextId";

export async function addView(articleId) {
  await db
    .update(articles)
    .set({ viewCount: sql`${articles.viewCount} + 1` })
    .where(and(eq(articles.id, articleId), eq(articles.status, "PUBLISHED")));
}

export async function getUserReaction(userId, articleId) {
  const [row] = await db
    .select({ type: reactions.type })
    .from(reactions)
    .where(and(eq(reactions.userId, userId), eq(reactions.articleId, articleId)))
    .limit(1);
  return row ? row.type : null;
}

export async function setReaction(userId, articleId, type) {
  const current = await getUserReaction(userId, articleId);

  if (current === type) {
    await db.delete(reactions).where(and(eq(reactions.userId, userId), eq(reactions.articleId, articleId)));
    return null;
  }

  if (current) {
    await db
      .update(reactions)
      .set({ type, createdAt: new Date().toISOString() })
      .where(and(eq(reactions.userId, userId), eq(reactions.articleId, articleId)));
    return type;
  }

  await db.insert(reactions).values({ userId, articleId, type, createdAt: new Date().toISOString() });
  return type;
}

export async function addComment({ userId, articleId, parentId, body }) {
  await db.insert(comments).values({
    id: await nextId(comments, "cmt"),
    articleId,
    userId,
    parentId: parentId || null,
    body,
    status: "APPROVED",
    createdAt: new Date().toISOString(),
  });
}

export async function getCommentsForModeration() {
  const rows = await db
    .select({ comment: comments, readerName: users.name, articleTitle: articles.title })
    .from(comments)
    .leftJoin(users, eq(users.id, comments.userId))
    .leftJoin(articles, eq(articles.id, comments.articleId))
    .orderBy(desc(comments.createdAt));

  return rows.map(({ comment, readerName, articleTitle }) => ({
    ...comment,
    readerName: readerName || "Reader",
    articleTitle: articleTitle || "Deleted article",
  }));
}

export async function setCommentStatus(commentId, status) {
  await db.update(comments).set({ status }).where(eq(comments.id, commentId));
}

export async function deleteComment(commentId) {
  await db.delete(comments).where(eq(comments.id, commentId));
}

export async function getCommentArticleId(commentId) {
  const [row] = await db.select({ articleId: comments.articleId }).from(comments).where(eq(comments.id, commentId)).limit(1);
  return row ? row.articleId : null;
}

export async function isArticleAuthor(userId, articleId) {
  const [row] = await db
    .select({ userId: articleAuthors.userId })
    .from(articleAuthors)
    .where(and(eq(articleAuthors.articleId, articleId), eq(articleAuthors.userId, userId)))
    .limit(1);
  return Boolean(row);
}
