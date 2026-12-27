import { removeMediaIfUnused } from "@/lib/mediaCleanup";
import { and, asc, count, desc, eq, inArray, sql } from "drizzle-orm";
import { db } from "@/db";
import {
  articleAuthors,
  articles,
  articleTags,
  categories,
  editorialReviews,
  media,
  reporterProfiles,
  tags,
  users,
} from "@/db/schema";
import { queryArticles } from "@/lib/articleHelpers";
import { getPhotoChoices } from "@/lib/photoChoices";
import { ARTICLE_STATUSES } from "@/lib/articleStatus";
import nextId from "@/lib/nextId";
import { getActiveSubscriberIds } from "@/lib/subscription/subscriptionData";

const STAFF_ROLE_IDS = ["role-reporter", "role-editor", "role-admin"];

async function authorsOf(articleIds) {
  if (articleIds.length === 0) return new Map();

  const rows = await db
    .select({ articleId: articleAuthors.articleId, id: users.id, name: users.name, payAmount: reporterProfiles.payAmount })
    .from(articleAuthors)
    .innerJoin(users, eq(users.id, articleAuthors.userId))
    .leftJoin(reporterProfiles, eq(reporterProfiles.userId, users.id))
    .where(inArray(articleAuthors.articleId, articleIds))
    .orderBy(asc(articleAuthors.position));

  const subscriberIds = await getActiveSubscriberIds();
  const byArticle = new Map();
  rows.forEach((row) => {
    const list = byArticle.get(row.articleId) || [];
    list.push({ id: row.id, name: row.name, isMonetized: (row.payAmount || 0) > 0, isSubscriber: subscriberIds.has(row.id) });
    byArticle.set(row.articleId, list);
  });
  return byArticle;
}

const APPROVER_ROLES = { "role-admin": "admin", "role-editor": "editor" };

async function approversOf(list) {
  const done = list.filter((article) => article.status === "PUBLISHED" || article.status === "SCHEDULED");
  if (done.length === 0) return new Map();

  const reviewRows = await db
    .select({ articleId: editorialReviews.articleId, name: users.name, roleId: users.roleId })
    .from(editorialReviews)
    .innerJoin(users, eq(users.id, editorialReviews.editorId))
    .where(and(inArray(editorialReviews.articleId, done.map((article) => article.id)), eq(editorialReviews.decision, "APPROVED")))
    .orderBy(desc(editorialReviews.reviewedAt));

  const byArticle = new Map();
  reviewRows.forEach((row) => {
    if (!byArticle.has(row.articleId)) byArticle.set(row.articleId, { name: row.name, role: APPROVER_ROLES[row.roleId] || "editor" });
  });

  const selfPublished = done.filter((article) => !byArticle.has(article.id) && article.submittedById);
  if (selfPublished.length > 0) {
    const staff = await db
      .select({ id: users.id, name: users.name, roleId: users.roleId })
      .from(users)
      .where(inArray(users.id, [...new Set(selfPublished.map((article) => article.submittedById))]));
    selfPublished.forEach((article) => {
      const person = staff.find((user) => user.id === article.submittedById);
      if (person && APPROVER_ROLES[person.roleId]) byArticle.set(article.id, { name: person.name, role: APPROVER_ROLES[person.roleId] });
    });
  }

  return byArticle;
}

function lastChanged(article) {
  return article.updatedAt || article.publishedAt || article.createdAt;
}

export async function reviewsFor(articleId) {
  const rows = await db
    .select({ review: editorialReviews, editorName: users.name })
    .from(editorialReviews)
    .leftJoin(users, eq(users.id, editorialReviews.editorId))
    .where(eq(editorialReviews.articleId, articleId))
    .orderBy(desc(editorialReviews.reviewedAt));

  return rows.map(({ review, editorName }) => ({ ...review, editorName: editorName || "Editor" }));
}

export async function getAllArticles() {
  const rows = await queryArticles({ orderBy: [desc(articles.updatedAt)] });
  const [authors, approvers] = await Promise.all([authorsOf(rows.map((article) => article.id)), approversOf(rows)]);

  return rows
    .map((article) => ({
      ...article,
      authors: authors.get(article.id) || [],
      approvedBy: approvers.get(article.id) || null,
      lastChangedAt: lastChanged(article),
    }))
    .sort((a, b) => new Date(b.lastChangedAt) - new Date(a.lastChangedAt));
}

export async function getArticleCounts() {
  const rows = await db
    .select({ status: articles.status, total: count() })
    .from(articles)
    .groupBy(articles.status);

  return ARTICLE_STATUSES.map((status) => ({
    ...status,
    count: (rows.find((row) => row.status === status.value) || { total: 0 }).total,
  }));
}

export async function getArticleFilterOptions() {
  const authorRows = await db
    .selectDistinct({ id: users.id, name: users.name })
    .from(articleAuthors)
    .innerJoin(users, eq(users.id, articleAuthors.userId))
    .orderBy(asc(users.name));
  const categoryRows = await db
    .select({ id: categories.id, name: categories.name })
    .from(categories)
    .orderBy(asc(categories.id));

  return { categories: categoryRows, authors: authorRows };
}

export async function getArticleIds() {
  return db.select({ id: articles.id }).from(articles);
}

export async function getArticleForStaff(articleId) {
  const [article] = await queryArticles({ where: eq(articles.id, articleId), limit: 1 });
  if (!article) return null;

  const [authors, approvers] = await Promise.all([authorsOf([articleId]), approversOf([article])]);
  const tagRows = await db.select().from(articleTags).where(eq(articleTags.articleId, articleId));

  return {
    ...article,
    authors: authors.get(articleId) || [],
    approvedBy: approvers.get(articleId) || null,
    tagIds: tagRows.map((link) => link.tagId),
    reviews: await reviewsFor(articleId),
  };
}

export async function getStaffArticleFormOptions() {
  const allCategories = await db.select().from(categories).orderBy(asc(categories.id));
  const sections = allCategories
    .filter((category) => !category.parentId)
    .map((parent) => ({
      ...parent,
      children: allCategories.filter((category) => category.parentId === parent.id),
    }));

  const [photoPage, authorRows, tagRows] = await Promise.all([
    getPhotoChoices(),
    db
      .select({ id: users.id, name: users.name, roleId: users.roleId })
      .from(users)
      .where(and(inArray(users.roleId, STAFF_ROLE_IDS), eq(users.status, "ACTIVE")))
      .orderBy(asc(users.name)),
    db.select().from(tags).orderBy(asc(tags.name)),
  ]);

  return { sections, tags: tagRows, photoPage, reporters: authorRows };
}

export async function isCategory(categoryId) {
  const [row] = await db.select({ id: categories.id }).from(categories).where(eq(categories.id, categoryId)).limit(1);
  return Boolean(row);
}

export async function keepValidTagIds(tagIds) {
  if (tagIds.length === 0) return [];
  const rows = await db.select({ id: tags.id }).from(tags).where(inArray(tags.id, tagIds));
  return rows.map((row) => row.id);
}

export async function keepStaffIds(userIds) {
  if (userIds.length === 0) return [];
  const rows = await db
    .select({ id: users.id })
    .from(users)
    .where(and(inArray(users.id, userIds), inArray(users.roleId, STAFF_ROLE_IDS)));
  const found = rows.map((row) => row.id);
  return userIds.filter((userId) => found.includes(userId));
}

export async function findPhoto(mediaId) {
  const [photo] = await db
    .select()
    .from(media)
    .where(and(eq(media.id, mediaId), eq(media.type, "IMAGE")))
    .limit(1);
  return photo || null;
}

async function replaceAuthors(articleId, authorIds) {
  await db.delete(articleAuthors).where(eq(articleAuthors.articleId, articleId));
  if (authorIds.length > 0) {
    await db
      .insert(articleAuthors)
      .values(authorIds.map((userId, index) => ({ articleId, userId, position: index + 1 })));
  }
}

async function replaceTags(articleId, tagIds) {
  await db.delete(articleTags).where(eq(articleTags.articleId, articleId));
  if (tagIds.length > 0) {
    await db.insert(articleTags).values(tagIds.map((tagId) => ({ articleId, tagId })));
  }
}

async function nextBreakingPriority() {
  const [row] = await db
    .select({ top: sql`coalesce(max(${articles.breakingPriority}), 0)`.mapWith(Number) })
    .from(articles)
    .where(eq(articles.isBreaking, true));
  return row.top + 1;
}

function contentFields(values, photo) {
  return {
    categoryId: values.categoryId || null,
    title: values.title,
    slug: values.slug,
    metaTitle: values.metaTitle || values.title,
    metaDescription: values.summary,
    body: values.body,
    featuredImageId: photo ? photo.id : null,
    image: photo ? photo.file : null,
    imageAlt: photo ? photo.altText || values.title : "",
    isFeatured: values.isFeatured,
  };
}

function publishingFields(article, publishing, now) {
  if (publishing.mode === "now") {
    return {
      status: "PUBLISHED",
      scheduledAt: null,
      publishedAt: article && article.status === "PUBLISHED" ? article.publishedAt : now,
    };
  }
  if (publishing.mode === "schedule") {
    return { status: "SCHEDULED", scheduledAt: publishing.scheduledAt };
  }
  if (publishing.mode === "keep" && article) return {};
  return { status: "DRAFT", scheduledAt: null };
}

async function breakingFields(article, isBreaking) {
  if (!isBreaking) return { isBreaking: false, breakingPriority: 0 };
  if (article && article.isBreaking) return {};
  return { isBreaking: true, breakingPriority: await nextBreakingPriority() };
}

export async function createStaffArticle(userId, values, photo, publishing, now) {
  const id = await nextId(articles, "art");

  await db.insert(articles).values({
    id,
    submittedById: userId,
    ...contentFields(values, photo),
    ...publishingFields(null, publishing, now),
    ...(await breakingFields(null, values.isBreaking)),
    viewCount: 0,
    publishedAt: publishing.mode === "now" ? now : null,
    createdAt: now,
    updatedAt: now,
  });

  await replaceAuthors(id, values.authorIds);
  await replaceTags(id, values.tagIds);

  return id;
}

export async function updateStaffArticle(articleId, values, photo, publishing, now, editorId) {
  const [article] = await db.select().from(articles).where(eq(articles.id, articleId)).limit(1);
  if (!article) return;

  const wasLive = article.status === "PUBLISHED" || article.status === "SCHEDULED";
  if (!wasLive && (publishing.mode === "now" || publishing.mode === "schedule") && editorId !== article.submittedById) {
    await db.insert(editorialReviews).values({
      id: await nextId(editorialReviews, "review"),
      articleId,
      editorId,
      decision: "APPROVED",
      comment: null,
      reviewedAt: now,
    });
  }

  await db
    .update(articles)
    .set({
      ...contentFields(values, photo),
      ...publishingFields(article, publishing, now),
      ...(await breakingFields(article, values.isBreaking)),
      updatedAt: now,
    })
    .where(eq(articles.id, articleId));

  await replaceAuthors(articleId, values.authorIds);
  await replaceTags(articleId, values.tagIds);
}

export async function deleteStaffArticle(articleId) {
  const [article] = await db.select({ mediaId: articles.featuredImageId }).from(articles).where(eq(articles.id, articleId)).limit(1);
  await db.delete(articles).where(eq(articles.id, articleId));
  if (article) await removeMediaIfUnused(article.mediaId);
}
