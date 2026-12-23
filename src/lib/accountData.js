import { and, desc, eq, inArray, sql } from "drizzle-orm";
import { db } from "@/db";
import { articles, bookmarks, newsletterSubscribers } from "@/db/schema";
import { queryPublished } from "@/lib/articleHelpers";

export async function getBookmarkedNews(userId) {
  const saved = await db.select().from(bookmarks).where(eq(bookmarks.userId, userId)).orderBy(desc(bookmarks.createdAt));
  if (saved.length === 0) return [];

  const published = await queryPublished({ where: inArray(articles.id, saved.map((item) => item.articleId)) });

  return saved
    .map((bookmark) => {
      const article = published.find((item) => item.id === bookmark.articleId);
      return article ? { ...article, savedAt: bookmark.createdAt } : null;
    })
    .filter(Boolean);
}

export async function isBookmarked(userId, articleId) {
  const [row] = await db
    .select({ articleId: bookmarks.articleId })
    .from(bookmarks)
    .where(and(eq(bookmarks.userId, userId), eq(bookmarks.articleId, articleId)))
    .limit(1);
  return Boolean(row);
}

export async function addBookmark(userId, articleId) {
  await db
    .insert(bookmarks)
    .values({ userId, articleId, createdAt: new Date().toISOString() })
    .onConflictDoNothing();
}

export async function removeBookmark(userId, articleId) {
  await db.delete(bookmarks).where(and(eq(bookmarks.userId, userId), eq(bookmarks.articleId, articleId)));
}

export async function subscribeEmail(email) {
  const [existing] = await db
    .select()
    .from(newsletterSubscribers)
    .where(eq(sql`lower(${newsletterSubscribers.email})`, email.toLowerCase()))
    .limit(1);

  if (existing) {
    await db.update(newsletterSubscribers).set({ status: "SUBSCRIBED" }).where(eq(newsletterSubscribers.id, existing.id));
    return;
  }

  await db.insert(newsletterSubscribers).values({
    id: `subscriber-${Date.now().toString(36)}`,
    userId: null,
    email: email.toLowerCase(),
    status: "SUBSCRIBED",
    subscribedAt: new Date().toISOString(),
  });
}
