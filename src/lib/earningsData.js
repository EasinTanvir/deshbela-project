import { and, asc, desc, eq, inArray, sql } from "drizzle-orm";
import { db } from "@/db";
import {
  articleAuthors,
  articles,
  categories,
  reporterPayouts,
  reporterProfiles,
  users,
} from "@/db/schema";
import { isEditorOrAdmin } from "@/lib/currentUser";
import { earningFor } from "@/lib/earnings";
import nextId from "@/lib/nextId";

function round(value) {
  return Math.round(value * 100) / 100;
}

async function publishedTotals() {
  const rows = await db
    .select({
      userId: articleAuthors.userId,
      stories: sql`count(${articles.id})`.mapWith(Number),
      views: sql`coalesce(sum(${articles.viewCount}), 0)`.mapWith(Number),
    })
    .from(articleAuthors)
    .innerJoin(articles, and(eq(articles.id, articleAuthors.articleId), eq(articles.status, "PUBLISHED")))
    .groupBy(articleAuthors.userId);

  return new Map(rows.map((row) => [row.userId, row]));
}

async function payoutTotals() {
  const rows = await db
    .select({ userId: reporterPayouts.reporterId, paid: sql`coalesce(sum(${reporterPayouts.amount}), 0)`.mapWith(Number) })
    .from(reporterPayouts)
    .groupBy(reporterPayouts.reporterId);

  return new Map(rows.map((row) => [row.userId, row.paid]));
}

function buildRow({ user, profile }, totals, paidMap) {
  const published = totals.get(user.id) || { stories: 0, views: 0 };
  const earned = earningFor(published.views, profile.payAmount, profile.payViews);
  const paid = round(paidMap.get(user.id) || 0);

  return {
    userId: user.id,
    profileId: profile.id,
    name: user.name,
    email: user.email,
    designation: profile.designation,
    photoUrl: profile.photoUrl,
    payAmount: profile.payAmount,
    payViews: profile.payViews,
    isApproved: profile.payAmount > 0,
    stories: published.stories,
    views: published.views,
    earned,
    paid,
    due: round(Math.max(0, earned - paid)),
  };
}

export async function getReporterEarnings() {
  const [people, totals, paidMap] = await Promise.all([
    db
      .select({ user: users, profile: reporterProfiles })
      .from(reporterProfiles)
      .innerJoin(users, eq(users.id, reporterProfiles.userId))
      .orderBy(asc(users.name)),
    publishedTotals(),
    payoutTotals(),
  ]);

  return people.map((person) => buildRow(person, totals, paidMap));
}

export async function getReporterEarning(userId) {
  const [person] = await db
    .select({ user: users, profile: reporterProfiles })
    .from(reporterProfiles)
    .innerJoin(users, eq(users.id, reporterProfiles.userId))
    .where(eq(reporterProfiles.userId, userId))
    .limit(1);
  if (!person) return null;

  const [totals, paidMap] = await Promise.all([publishedTotals(), payoutTotals()]);
  return buildRow(person, totals, paidMap);
}

export async function getEarningArticles(userId, payAmount, payViews) {
  const ids = (await db.select({ id: articleAuthors.articleId }).from(articleAuthors).where(eq(articleAuthors.userId, userId))).map(
    (row) => row.id,
  );
  if (ids.length === 0) return [];

  const rows = await db
    .select({ article: articles, categoryName: categories.name })
    .from(articles)
    .leftJoin(categories, eq(categories.id, articles.categoryId))
    .where(and(inArray(articles.id, ids), eq(articles.status, "PUBLISHED")))
    .orderBy(desc(articles.viewCount));

  return rows.map(({ article, categoryName }) => ({
    id: article.id,
    title: article.title,
    slug: article.slug,
    categoryName: categoryName || "-",
    publishedAt: article.publishedAt,
    views: article.viewCount,
    earned: earningFor(article.viewCount, payAmount, payViews),
  }));
}

export async function getPayouts(userId) {
  const rows = await db
    .select({ payout: reporterPayouts, recordedByName: users.name })
    .from(reporterPayouts)
    .leftJoin(users, eq(users.id, reporterPayouts.recordedBy))
    .where(eq(reporterPayouts.reporterId, userId))
    .orderBy(desc(reporterPayouts.paidAt));

  return rows.map(({ payout, recordedByName }) => ({ ...payout, recordedByName: recordedByName || "Staff" }));
}

export async function addPayout({ reporterId, amount, note, recordedBy, paidAt }) {
  await db.insert(reporterPayouts).values({
    id: await nextId(reporterPayouts, "pay"),
    reporterId,
    amount,
    note,
    recordedBy,
    paidAt,
  });
}

export async function getPayout(payoutId) {
  const [payout] = await db.select().from(reporterPayouts).where(eq(reporterPayouts.id, payoutId)).limit(1);
  return payout || null;
}

export async function deletePayout(payoutId) {
  await db.delete(reporterPayouts).where(eq(reporterPayouts.id, payoutId));
}

export async function getPaidTotal(userId) {
  const paidMap = await payoutTotals();
  return round(paidMap.get(userId) || 0);
}

export async function getArticleEarningsFor(user, articleId) {
  const [article] = await db.select({ viewCount: articles.viewCount }).from(articles).where(eq(articles.id, articleId)).limit(1);
  if (!article) return null;

  const rows = await db
    .select({ userId: users.id, name: users.name, payAmount: reporterProfiles.payAmount, payViews: reporterProfiles.payViews })
    .from(articleAuthors)
    .innerJoin(users, eq(users.id, articleAuthors.userId))
    .leftJoin(reporterProfiles, eq(reporterProfiles.userId, users.id))
    .where(eq(articleAuthors.articleId, articleId))
    .orderBy(asc(articleAuthors.position));

  const isStaff = isEditorOrAdmin(user);
  const isAuthor = rows.some((row) => row.userId === user.id);
  if (!isStaff && !isAuthor) return null;

  const reporters = rows.map((row) => {
    const payAmount = row.payAmount || 0;
    return {
      userId: row.userId,
      name: row.name,
      payAmount,
      isMonetized: payAmount > 0,
      earned: earningFor(article.viewCount, payAmount, row.payViews || 1000),
    };
  });

  const shown = isStaff ? reporters : reporters.filter((reporter) => reporter.userId === user.id);

  return {
    views: article.viewCount,
    reporters: shown,
    total: round(shown.reduce((sum, reporter) => sum + reporter.earned, 0)),
    isStaff,
  };
}
