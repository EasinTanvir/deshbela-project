import { deleteStoredFile } from "@/lib/fileStorage";
import { removeMediaIfUnused } from "@/lib/mediaCleanup";
import { and, count, desc, eq, inArray } from "drizzle-orm";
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
import { reviewsFor } from "@/lib/adminArticleData";
import { queryArticles } from "@/lib/articleHelpers";
import { ARTICLE_STATUSES } from "@/lib/articleStatus";
import { earningFor } from "@/lib/earnings";
import { getPaidTotal } from "@/lib/earningsData";
import { resolveImage, storeImage } from "@/lib/imageValue";
import nextId from "@/lib/nextId";

async function ownArticleIds(userId) {
  const rows = await db.select({ articleId: articleAuthors.articleId }).from(articleAuthors).where(eq(articleAuthors.userId, userId));
  return rows.map((row) => row.articleId);
}

function lastChanged(article) {
  return article.updatedAt || article.publishedAt || article.createdAt;
}

export async function getReporterArticles(userId) {
  const ids = await ownArticleIds(userId);
  if (ids.length === 0) return [];

  const rows = await queryArticles({ where: inArray(articles.id, ids) });
  return rows
    .map((article) => ({ ...article, lastChangedAt: lastChanged(article) }))
    .sort((a, b) => new Date(b.lastChangedAt) - new Date(a.lastChangedAt));
}

export async function getStatusCounts(userId) {
  const own = await getReporterArticles(userId);

  return ARTICLE_STATUSES.map((status) => ({
    ...status,
    count: own.filter((article) => article.status === status.value).length,
  }));
}

export async function getRejectedWithFeedback(userId) {
  const own = await getReporterArticles(userId);

  return Promise.all(
    own
      .filter((article) => article.status === "REJECTED")
      .map(async (article) => ({ ...article, feedback: (await reviewsFor(article.id))[0] || null })),
  );
}

export async function getAllArticleIds() {
  return db.select({ id: articles.id }).from(articles);
}

export async function getReporterArticle(userId, articleId) {
  if (!(await ownArticleIds(userId)).includes(articleId)) return null;

  const [article] = await queryArticles({ where: eq(articles.id, articleId), limit: 1 });
  if (!article) return null;

  const tagRows = await db.select().from(articleTags).where(eq(articleTags.articleId, articleId));

  return {
    ...article,
    tagIds: tagRows.map((link) => link.tagId),
    reviews: await reviewsFor(articleId),
  };
}

export async function getArticleFormOptions(userId) {
  const allCategories = await db.select().from(categories).orderBy(categories.id);
  const sections = allCategories
    .filter((category) => !category.parentId)
    .map((parent) => ({
      ...parent,
      children: allCategories.filter((category) => category.parentId === parent.id),
    }));

  const photoRows = await db
    .select()
    .from(media)
    .where(and(eq(media.uploadedById, userId), eq(media.type, "IMAGE")))
    .orderBy(desc(media.createdAt));
  const photos = photoRows.map((item) => ({ id: item.id, file: resolveImage(item.file), altText: item.altText }));

  const tagRows = await db.select().from(tags).orderBy(tags.name);

  return { sections, tags: tagRows, photos };
}

export async function isSlugTaken(slug, exceptArticleId) {
  const rows = await db.select({ id: articles.id }).from(articles).where(eq(articles.slug, slug));
  return rows.some((row) => row.id !== exceptArticleId);
}

export async function isValidCategory(categoryId) {
  const [row] = await db.select({ id: categories.id }).from(categories).where(eq(categories.id, categoryId)).limit(1);
  return Boolean(row);
}

export async function filterValidTagIds(tagIds) {
  if (tagIds.length === 0) return [];
  const rows = await db.select({ id: tags.id }).from(tags).where(inArray(tags.id, tagIds));
  return rows.map((row) => row.id);
}

export async function findOwnPhoto(userId, mediaId) {
  const [photo] = await db
    .select()
    .from(media)
    .where(and(eq(media.id, mediaId), eq(media.uploadedById, userId)))
    .limit(1);
  return photo || null;
}

async function setArticleTags(articleId, tagIds) {
  await db.delete(articleTags).where(eq(articleTags.articleId, articleId));
  if (tagIds.length > 0) {
    await db.insert(articleTags).values(tagIds.map((tagId) => ({ articleId, tagId })));
  }
}

function articleFields(values, photo) {
  return {
    categoryId: values.categoryId || null,
    title: values.title,
    slug: values.slug,
    metaTitle: values.metaTitle || values.title,
    metaDescription: values.summary,
    body: values.body,
    featuredImageId: photo ? photo.id : null,
    image: photo ? photo.file : null,
    imageAlt: photo ? photo.altText : "",
  };
}

export async function createArticle(userId, values, photo, status, now) {
  const id = await nextId(articles, "art");

  await db.insert(articles).values({
    id,
    submittedById: userId,
    ...articleFields(values, photo),
    status,
    isBreaking: false,
    breakingPriority: 0,
    isFeatured: false,
    isMembersOnly: false,
    viewCount: 0,
    scheduledAt: null,
    publishedAt: null,
    createdAt: now,
    updatedAt: now,
  });

  await db.insert(articleAuthors).values({ articleId: id, userId, position: 1 });
  await setArticleTags(id, values.tagIds);

  return id;
}

export async function updateArticle(articleId, values, photo, status, now) {
  await db
    .update(articles)
    .set({ ...articleFields(values, photo), status, updatedAt: now })
    .where(eq(articles.id, articleId));
  await setArticleTags(articleId, values.tagIds);
}

export async function deleteArticle(articleId) {
  const [article] = await db.select({ mediaId: articles.featuredImageId }).from(articles).where(eq(articles.id, articleId)).limit(1);
  await db.delete(articles).where(eq(articles.id, articleId));
  if (article) await removeMediaIfUnused(article.mediaId);
}

export async function getReporterMedia(userId) {
  const rows = await db
    .select({ item: media, usedIn: count(articles.id) })
    .from(media)
    .leftJoin(articles, eq(articles.featuredImageId, media.id))
    .where(eq(media.uploadedById, userId))
    .groupBy(media.id)
    .orderBy(desc(media.createdAt));

  return rows.map(({ item, usedIn }) => ({ ...item, file: resolveImage(item.file), usedIn }));
}

export async function addMedia(userId, { file, altText, caption, sizeBytes }, now) {
  const id = await nextId(media, "media");
  await db.insert(media).values({
    id,
    uploadedById: userId,
    type: "IMAGE",
    file: storeImage(file),
    altText,
    caption,
    sizeBytes,
    createdAt: now,
  });
  return { id, file: resolveImage(file), altText };
}

export async function deleteMedia(userId, mediaId) {
  const [used] = await db.select({ total: count() }).from(articles).where(eq(articles.featuredImageId, mediaId));
  const [owned] = await db
    .select({ id: media.id })
    .from(media)
    .where(and(eq(media.id, mediaId), eq(media.uploadedById, userId)))
    .limit(1);
  if (used.total > 0 || !owned) return false;

  const [item] = await db.select({ file: media.file }).from(media).where(eq(media.id, mediaId)).limit(1);
  await db.delete(media).where(eq(media.id, mediaId));
  await deleteStoredFile(item.file);
  return true;
}

export async function getReporterProfile(userId) {
  const [row] = await db
    .select({ user: users, profile: reporterProfiles })
    .from(users)
    .innerJoin(reporterProfiles, eq(reporterProfiles.userId, users.id))
    .where(eq(users.id, userId))
    .limit(1);
  if (!row) return null;

  return {
    name: row.user.name,
    email: row.user.email,
    designation: row.profile.designation,
    bio: row.profile.bio,
    photoUrl: row.profile.photoUrl,
  };
}

export async function updateReporterProfile(userId, { bio, photoUrl }) {
  const changes = photoUrl ? { bio, photoUrl } : { bio };
  if (photoUrl) {
    const [profile] = await db.select({ photoUrl: reporterProfiles.photoUrl }).from(reporterProfiles).where(eq(reporterProfiles.userId, userId)).limit(1);
    if (profile) await deleteStoredFile(profile.photoUrl);
  }
  await db.update(reporterProfiles).set(changes).where(eq(reporterProfiles.userId, userId));
}

export async function getPayRate(userId) {
  const [profile] = await db.select().from(reporterProfiles).where(eq(reporterProfiles.userId, userId)).limit(1);
  return { payAmount: profile ? profile.payAmount || 0 : 0, payViews: profile ? profile.payViews || 1000 : 1000 };
}

export async function getPerformance(userId) {
  const own = await getReporterArticles(userId);
  const published = own.filter((article) => article.status === "PUBLISHED");
  const totalViews = published.reduce((sum, article) => sum + article.viewCount, 0);

  const ownIds = own.map((article) => article.id);
  const reviews =
    ownIds.length > 0 ? await db.select().from(editorialReviews).where(inArray(editorialReviews.articleId, ownIds)) : [];
  const approved = reviews.filter((review) => review.decision === "APPROVED").length;

  const sectionMap = new Map();
  published.forEach((article) => {
    const name = article.category ? article.category.name : "Other";
    const current = sectionMap.get(name) || { name, stories: 0, views: 0 };
    current.stories += 1;
    current.views += article.viewCount;
    sectionMap.set(name, current);
  });

  const { payAmount, payViews } = await getPayRate(userId);
  const earnings = earningFor(totalViews, payAmount, payViews);
  const paid = await getPaidTotal(userId);

  return {
    publishedCount: published.length,
    totalViews,
    payAmount,
    payViews,
    earnings,
    paid,
    due: Math.round(Math.max(0, earnings - paid) * 100) / 100,
    averageViews: published.length > 0 ? Math.round(totalViews / published.length) : 0,
    reviewCount: reviews.length,
    approvedCount: approved,
    approvalRate: reviews.length > 0 ? Math.round((approved / reviews.length) * 100) : null,
    topArticles: [...published].sort((a, b) => b.viewCount - a.viewCount),
    sections: [...sectionMap.values()].sort((a, b) => b.views - a.views),
  };
}
