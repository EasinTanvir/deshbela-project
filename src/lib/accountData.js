import { and, desc, eq, inArray, isNull, or, sql } from "drizzle-orm";
import { db } from "@/db";
import {
  articles,
  bookmarks,
  categories,
  categoryPreferences,
  membershipPlans,
  memberships,
  newsletterSubscribers,
  payments,
  pushSubscriptions,
} from "@/db/schema";
import { getCategoryWithChildrenIds, queryPublished } from "@/lib/articleHelpers";
import { subscriberFirst } from "@/lib/subscription/ranking";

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

async function findSubscriber(user) {
  const [subscriber] = await db
    .select()
    .from(newsletterSubscribers)
    .where(or(eq(newsletterSubscribers.userId, user.id), eq(sql`lower(${newsletterSubscribers.email})`, user.email.toLowerCase())))
    .limit(1);
  return subscriber || null;
}

export async function getNotificationSettings(user) {
  const subscriber = await findSubscriber(user);
  const devices = await db.select().from(pushSubscriptions).where(eq(pushSubscriptions.userId, user.id));

  return {
    newsletter: subscriber ? subscriber.status === "SUBSCRIBED" : false,
    pushDevices: devices.length,
  };
}

export async function setNewsletterSubscription(user, isSubscribed) {
  const status = isSubscribed ? "SUBSCRIBED" : "UNSUBSCRIBED";
  const subscriber = await findSubscriber(user);

  if (subscriber) {
    await db
      .update(newsletterSubscribers)
      .set({ status, userId: user.id })
      .where(eq(newsletterSubscribers.id, subscriber.id));
    return;
  }

  if (isSubscribed) {
    await db.insert(newsletterSubscribers).values({
      id: `subscriber-${Date.now().toString(36)}`,
      userId: user.id,
      email: user.email,
      status,
      subscribedAt: new Date().toISOString(),
    });
  }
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

export async function getMembershipSummary(userId) {
  const rows = await db
    .select({ membership: memberships, plan: membershipPlans })
    .from(memberships)
    .leftJoin(membershipPlans, eq(membershipPlans.id, memberships.planId))
    .where(eq(memberships.userId, userId))
    .orderBy(desc(memberships.startDate));

  const userMemberships = rows.map(({ membership, plan }) => ({ ...membership, plan }));

  const membershipIds = userMemberships.map((item) => item.id);
  const paymentRows =
    membershipIds.length > 0
      ? await db.select().from(payments).where(inArray(payments.membershipId, membershipIds)).orderBy(desc(payments.paidAt))
      : [];

  const userPayments = paymentRows.map((payment) => ({
    ...payment,
    planName: userMemberships.find((item) => item.id === payment.membershipId).plan.name,
  }));

  return {
    current: userMemberships.find((item) => item.status === "ACTIVE") || null,
    last: userMemberships[0] || null,
    payments: userPayments,
  };
}

export async function getFavouriteCategoryIds(userId) {
  const rows = await db.select().from(categoryPreferences).where(eq(categoryPreferences.userId, userId));
  return rows.map((item) => item.categoryId);
}

export async function getMainCategoryOptions() {
  return db.select().from(categories).where(isNull(categories.parentId)).orderBy(categories.id);
}

export async function getFeedNews(categoryIds, limit = 12) {
  if (categoryIds.length === 0) return [];

  const allowedIds = (await Promise.all(categoryIds.map((id) => getCategoryWithChildrenIds(id)))).flat();
  return queryPublished({ where: inArray(articles.categoryId, allowedIds), orderBy: subscriberFirst, limit });
}

export async function setFavouriteCategories(userId, categoryIds) {
  await db.delete(categoryPreferences).where(eq(categoryPreferences.userId, userId));
  if (categoryIds.length > 0) {
    await db.insert(categoryPreferences).values(categoryIds.map((categoryId) => ({ userId, categoryId })));
  }
}
