import articleAuthors from "@/data/articleAuthors";
import articles from "@/data/articles";
import articleTags from "@/data/articleTags";
import categories from "@/data/categories";
import editorialReviews from "@/data/editorialReviews";
import media from "@/data/media";
import tags from "@/data/tags";
import users from "@/data/users";
import { ARTICLE_STATUSES } from "@/lib/articleStatus";
import { withCategory } from "@/lib/articleHelpers";
import nextId from "@/lib/nextId";

const STAFF_ROLE_IDS = ["role-reporter", "role-editor", "role-admin"];

function authorsOf(articleId) {
  return articleAuthors
    .filter((link) => link.articleId === articleId)
    .sort((a, b) => a.position - b.position)
    .map((link) => users.find((user) => user.id === link.userId))
    .filter(Boolean)
    .map((user) => ({ id: user.id, name: user.name }));
}

function lastChanged(article) {
  return article.updatedAt || article.publishedAt || article.createdAt;
}

export function reviewsFor(articleId) {
  return editorialReviews
    .filter((review) => review.articleId === articleId)
    .sort((a, b) => new Date(b.reviewedAt) - new Date(a.reviewedAt))
    .map((review) => {
      const editor = users.find((user) => user.id === review.editorId);
      return { ...review, editorName: editor ? editor.name : "Editor" };
    });
}

export async function getAllArticles() {
  return articles
    .map((article) => ({ ...withCategory(article), authors: authorsOf(article.id), lastChangedAt: lastChanged(article) }))
    .sort((a, b) => new Date(b.lastChangedAt) - new Date(a.lastChangedAt));
}

export async function getArticleCounts() {
  return ARTICLE_STATUSES.map((status) => ({
    ...status,
    count: articles.filter((article) => article.status === status.value).length,
  }));
}

export async function getArticleFilterOptions() {
  const authorIds = new Set(articleAuthors.map((link) => link.userId));

  return {
    categories: categories.map((category) => ({ id: category.id, name: category.name })),
    authors: users.filter((user) => authorIds.has(user.id)).map((user) => ({ id: user.id, name: user.name })),
  };
}

export async function getArticleIds() {
  return articles.map((article) => ({ id: article.id }));
}

export async function getArticleForStaff(articleId) {
  const article = articles.find((item) => item.id === articleId);
  if (!article) return null;

  return {
    ...withCategory(article),
    authors: authorsOf(articleId),
    tagIds: articleTags.filter((link) => link.articleId === articleId).map((link) => link.tagId),
    reviews: reviewsFor(articleId),
  };
}

export async function getStaffArticleFormOptions() {
  const sections = categories
    .filter((category) => !category.parentId)
    .map((parent) => ({
      ...parent,
      children: categories.filter((category) => category.parentId === parent.id),
    }));

  const photos = media
    .filter((item) => item.type === "IMAGE")
    .map((item) => ({ id: item.id, file: item.file, altText: item.altText }));

  const authors = users
    .filter((user) => STAFF_ROLE_IDS.includes(user.roleId) && user.status === "ACTIVE")
    .map((user) => ({ id: user.id, name: user.name }));

  return { sections, tags, photos, authors };
}

export async function isSlugUsed(slug, exceptArticleId) {
  return articles.some((article) => article.slug === slug && article.id !== exceptArticleId);
}

export async function isCategory(categoryId) {
  return categories.some((category) => category.id === categoryId);
}

export async function keepValidTagIds(tagIds) {
  return tagIds.filter((tagId) => tags.some((tag) => tag.id === tagId));
}

export async function keepStaffIds(userIds) {
  return userIds.filter((userId) =>
    users.some((user) => user.id === userId && STAFF_ROLE_IDS.includes(user.roleId)),
  );
}

export async function findPhoto(mediaId) {
  return media.find((item) => item.id === mediaId && item.type === "IMAGE") || null;
}

function replaceArticleRows(list, articleId, newLinks) {
  for (let index = list.length - 1; index >= 0; index -= 1) {
    if (list[index].articleId === articleId) list.splice(index, 1);
  }
  list.push(...newLinks);
}

function nextBreakingPriority() {
  const priorities = articles.filter((article) => article.isBreaking).map((article) => article.breakingPriority);
  return Math.max(0, ...priorities) + 1;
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
    imageAlt: photo ? photo.altText : "",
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
  return { status: "DRAFT", scheduledAt: null };
}

function breakingFields(article, isBreaking) {
  if (!isBreaking) return { isBreaking: false, breakingPriority: 0 };
  if (article && article.isBreaking) return {};
  return { isBreaking: true, breakingPriority: nextBreakingPriority() };
}

export async function createStaffArticle(userId, values, photo, publishing, now) {
  const article = {
    id: nextId(articles, "art"),
    submittedById: userId,
    ...contentFields(values, photo),
    ...publishingFields(null, publishing, now),
    ...breakingFields(null, values.isBreaking),
    isMembersOnly: false,
    viewCount: 0,
    publishedAt: publishing.mode === "now" ? now : null,
    createdAt: now,
    updatedAt: now,
  };

  articles.push(article);
  replaceArticleRows(articleAuthors, article.id, values.authorIds.map((authorId, index) => ({ articleId: article.id, userId: authorId, position: index + 1 })));
  replaceArticleRows(articleTags, article.id, values.tagIds.map((tagId) => ({ articleId: article.id, tagId })));

  return article.id;
}

export async function updateStaffArticle(articleId, values, photo, publishing, now) {
  const article = articles.find((item) => item.id === articleId);
  if (!article) return;

  Object.assign(
    article,
    contentFields(values, photo),
    publishingFields(article, publishing, now),
    breakingFields(article, values.isBreaking),
    { updatedAt: now },
  );
  replaceArticleRows(articleAuthors, articleId, values.authorIds.map((authorId, index) => ({ articleId, userId: authorId, position: index + 1 })));
  replaceArticleRows(articleTags, articleId, values.tagIds.map((tagId) => ({ articleId, tagId })));
}

export async function deleteStaffArticle(articleId) {
  const index = articles.findIndex((item) => item.id === articleId);
  if (index === -1) return;

  articles.splice(index, 1);
  replaceArticleRows(articleAuthors, articleId, []);
  replaceArticleRows(articleTags, articleId, []);
  replaceArticleRows(editorialReviews, articleId, []);
}
