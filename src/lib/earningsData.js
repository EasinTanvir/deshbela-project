import { and, asc, desc, eq, inArray, sql } from "drizzle-orm";
import { db } from "@/db";
import {
  articleAuthors,
  articles,
  categories,
  earningMarks,
  payoutItems,
  reporterPayouts,
  reporterProfiles,
  users,
} from "@/db/schema";
import { planPayout, startMarks, viewsOf } from "@/algorithm/payoutViews";
import { isEditorOrAdmin } from "@/lib/currentUser";
import { earningFor } from "@/lib/earnings";
import nextId from "@/lib/nextId";

function round(value) {
  return Math.round(value * 100) / 100;
}

function markKey(userId, articleId) {
  return `${userId}:${articleId}`;
}

export async function getEarningMarks(userId) {
  const rows = await (userId ? db.select().from(earningMarks).where(eq(earningMarks.userId, userId)) : db.select().from(earningMarks));
  return new Map(rows.map((row) => [markKey(row.userId, row.articleId), row]));
}

async function publishedStories(userId) {
  const published = and(eq(articles.id, articleAuthors.articleId), eq(articles.status, "PUBLISHED"));
  const query = db
    .select({ userId: articleAuthors.userId, articleId: articles.id, viewCount: articles.viewCount })
    .from(articleAuthors)
    .innerJoin(articles, published);
  return userId ? query.where(eq(articleAuthors.userId, userId)) : query;
}

async function publishedTotals() {
  const [stories, marks] = await Promise.all([publishedStories(), getEarningMarks()]);
  const totals = new Map();

  stories.forEach((story) => {
    const views = viewsOf(story.viewCount, marks.get(markKey(story.userId, story.articleId)));
    const current = totals.get(story.userId) || { stories: 0, views: 0, countedViews: 0, unpaidViews: 0 };
    current.stories += 1;
    current.views += story.viewCount;
    current.countedViews += views.countedViews;
    current.unpaidViews += views.unpaidViews;
    totals.set(story.userId, current);
  });

  return totals;
}

async function payoutTotals() {
  const rows = await db
    .select({ userId: reporterPayouts.reporterId, paid: sql`coalesce(sum(${reporterPayouts.amount}), 0)`.mapWith(Number) })
    .from(reporterPayouts)
    .groupBy(reporterPayouts.reporterId);

  return new Map(rows.map((row) => [row.userId, row.paid]));
}

function buildRow({ user, profile }, totals, paidMap) {
  const published = totals.get(user.id) || { stories: 0, views: 0, countedViews: 0, unpaidViews: 0 };
  const due = earningFor(published.unpaidViews, profile.payAmount, profile.payViews);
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
    countedViews: published.countedViews,
    unpaidViews: published.unpaidViews,
    earned: round(paid + due),
    paid,
    due,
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

export async function getCountedViews(userId) {
  const [stories, marks] = await Promise.all([publishedStories(userId), getEarningMarks(userId)]);
  return new Map(stories.map((story) => [story.articleId, viewsOf(story.viewCount, marks.get(markKey(userId, story.articleId))).countedViews]));
}

export async function getEarningArticles(userId, payAmount, payViews) {
  const ids = (await db.select({ id: articleAuthors.articleId }).from(articleAuthors).where(eq(articleAuthors.userId, userId))).map(
    (row) => row.id,
  );
  if (ids.length === 0) return [];

  const [rows, marks] = await Promise.all([
    db
      .select({ article: articles, categoryName: categories.name })
      .from(articles)
      .leftJoin(categories, eq(categories.id, articles.categoryId))
      .where(and(inArray(articles.id, ids), eq(articles.status, "PUBLISHED")))
      .orderBy(desc(articles.viewCount)),
    getEarningMarks(userId),
  ]);

  return rows.map(({ article, categoryName }) => {
    const views = viewsOf(article.viewCount, marks.get(markKey(userId, article.id)));
    return {
      id: article.id,
      title: article.title,
      slug: article.slug,
      categoryName: categoryName || "-",
      publishedAt: article.publishedAt,
      views: article.viewCount,
      startViews: views.startViews,
      paidViews: views.paidViews,
      unpaidViews: views.unpaidViews,
      earned: earningFor(views.countedViews, payAmount, payViews),
    };
  });
}

export async function getPayouts(userId) {
  const rows = await db
    .select({ payout: reporterPayouts, recordedByName: users.name })
    .from(reporterPayouts)
    .leftJoin(users, eq(users.id, reporterPayouts.recordedBy))
    .where(eq(reporterPayouts.reporterId, userId))
    .orderBy(desc(reporterPayouts.paidAt));

  return rows.map(({ payout, recordedByName }, index) => ({ ...payout, recordedByName: recordedByName || "Staff", isLatest: index === 0 }));
}

async function saveMarks(userId, marks) {
  if (marks.length === 0) return;
  await db
    .insert(earningMarks)
    .values(marks.map((mark) => ({ ...mark, userId })))
    .onConflictDoUpdate({
      target: [earningMarks.articleId, earningMarks.userId],
      set: { startViews: sql`excluded.start_views`, paidViews: sql`excluded.paid_views` },
    });
}

export async function startCounting(userId) {
  const stories = await db
    .select({ articleId: articles.id, viewCount: articles.viewCount })
    .from(articleAuthors)
    .innerJoin(articles, eq(articles.id, articleAuthors.articleId))
    .where(eq(articleAuthors.userId, userId));
  await saveMarks(userId, startMarks(stories));
}

export async function payReporter(reporter, { note, recordedBy, paidAt }) {
  const [stories, marks] = await Promise.all([publishedStories(reporter.userId), getEarningMarks(reporter.userId)]);
  const marksByArticle = new Map(stories.map((story) => [story.articleId, marks.get(markKey(reporter.userId, story.articleId))]));
  const plan = planPayout(stories, marksByArticle, reporter);
  if (plan.amount <= 0) return null;

  const payoutId = await nextId(reporterPayouts, "pay");
  await db.insert(reporterPayouts).values({ id: payoutId, reporterId: reporter.userId, amount: plan.amount, note, recordedBy, paidAt });

  const firstNumber = Number((await nextId(payoutItems, "item")).replace("item-", ""));
  await db.insert(payoutItems).values(
    plan.items.map((item, index) => ({
      id: `item-${firstNumber + index}`,
      payoutId,
      articleId: item.articleId,
      fromViews: item.fromViews,
      toViews: item.toViews,
      amount: item.amount,
    })),
  );

  await saveMarks(
    reporter.userId,
    plan.items.map((item) => ({
      articleId: item.articleId,
      startViews: viewsOf(item.toViews, marksByArticle.get(item.articleId)).startViews,
      paidViews: item.toViews,
    })),
  );

  return plan;
}

export async function getPayout(payoutId) {
  const [payout] = await db.select().from(reporterPayouts).where(eq(reporterPayouts.id, payoutId)).limit(1);
  return payout || null;
}

export async function isLatestPayout(payout) {
  const [latest] = await db
    .select({ id: reporterPayouts.id })
    .from(reporterPayouts)
    .where(eq(reporterPayouts.reporterId, payout.reporterId))
    .orderBy(desc(reporterPayouts.paidAt))
    .limit(1);
  return Boolean(latest && latest.id === payout.id);
}

export async function deletePayout(payout) {
  const items = await db.select().from(payoutItems).where(eq(payoutItems.payoutId, payout.id));
  for (const item of items) {
    await db
      .update(earningMarks)
      .set({ paidViews: item.fromViews })
      .where(and(eq(earningMarks.articleId, item.articleId), eq(earningMarks.userId, payout.reporterId)));
  }
  await db.delete(reporterPayouts).where(eq(reporterPayouts.id, payout.id));
}

export async function getArticleEarningsFor(user, articleId) {
  const [article] = await db.select({ viewCount: articles.viewCount }).from(articles).where(eq(articles.id, articleId)).limit(1);
  if (!article) return null;

  const [rows, marks] = await Promise.all([
    db
      .select({ userId: users.id, name: users.name, payAmount: reporterProfiles.payAmount, payViews: reporterProfiles.payViews })
      .from(articleAuthors)
      .innerJoin(users, eq(users.id, articleAuthors.userId))
      .leftJoin(reporterProfiles, eq(reporterProfiles.userId, users.id))
      .where(eq(articleAuthors.articleId, articleId))
      .orderBy(asc(articleAuthors.position)),
    db.select().from(earningMarks).where(eq(earningMarks.articleId, articleId)),
  ]);

  const isStaff = isEditorOrAdmin(user);
  const isAuthor = rows.some((row) => row.userId === user.id);
  if (!isStaff && !isAuthor) return null;

  const reporters = rows.map((row) => {
    const payAmount = row.payAmount || 0;
    const { countedViews } = viewsOf(article.viewCount, marks.find((mark) => mark.userId === row.userId));
    return {
      userId: row.userId,
      name: row.name,
      payAmount,
      isMonetized: payAmount > 0,
      countedViews,
      earned: earningFor(countedViews, payAmount, row.payViews || 1000),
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
