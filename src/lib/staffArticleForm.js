import { MAX_TAGS } from "@/constants/articleRules";
import { findPhoto, isCategory, isSlugUsed, keepStaffIds, keepValidTagIds } from "@/lib/adminArticleData";
import { nameToSlug } from "@/lib/articleHelpers";
import { dhakaInputToIso } from "@/lib/dhakaTime";

const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const PUBLISH_MODES = ["draft", "now", "schedule"];

function readText(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function readList(formData, name) {
  return formData.getAll(name).filter((value) => typeof value === "string");
}

export function readStaffArticleForm(formData) {
  const title = readText(formData, "title");
  const slug = readText(formData, "slug").toLowerCase();
  const publishMode = readText(formData, "publishMode");

  return {
    title,
    slug: slug || nameToSlug(title),
    categoryId: readText(formData, "categoryId"),
    summary: readText(formData, "summary"),
    body: readText(formData, "body").replace(/\r\n/g, "\n"),
    metaTitle: readText(formData, "metaTitle"),
    photoId: readText(formData, "photoId"),
    tagIds: readList(formData, "tagIds"),
    authorIds: readList(formData, "authorIds"),
    isFeatured: formData.get("isFeatured") === "on",
    isBreaking: formData.get("isBreaking") === "on",
    publishMode: PUBLISH_MODES.includes(publishMode) ? publishMode : "draft",
    scheduledAt: readText(formData, "scheduledAt"),
  };
}

export async function checkStaffArticle(values, articleId, now) {
  const errors = {};

  if (values.title.length < 10) errors.title = "Please write a title of at least 10 letters.";
  else if (values.title.length > 150) errors.title = "Please keep the title under 150 letters.";

  if (!SLUG_PATTERN.test(values.slug)) {
    errors.slug = "Use only small letters, numbers and dashes.";
  } else if (await isSlugUsed(values.slug, articleId)) {
    errors.slug = "Another article already uses this web address.";
  }

  if (values.categoryId && !(await isCategory(values.categoryId))) {
    errors.categoryId = "Please choose a section from the list.";
  }

  if (values.summary.length > 300) errors.summary = "Please keep the summary under 300 letters.";
  if (values.metaTitle.length > 70) errors.metaTitle = "Please keep the search title under 70 letters.";

  const tagIds = await keepValidTagIds(values.tagIds);
  if (tagIds.length > MAX_TAGS) errors.tagIds = `Please choose up to ${MAX_TAGS} tags.`;

  const authorIds = await keepStaffIds([...new Set(values.authorIds)]);
  if (authorIds.length === 0) errors.authorIds = "Please choose at least one author.";

  const photo = values.photoId ? await findPhoto(values.photoId) : null;
  if (values.photoId && !photo) errors.photoId = "Please choose a photo from the media library.";

  const publishing = { mode: values.publishMode, scheduledAt: null };

  if (values.publishMode !== "draft") {
    const wordCount = values.body.split(/\s+/).filter(Boolean).length;

    if (!values.categoryId) errors.categoryId = "Please choose a section.";
    if (values.summary.length < 30) errors.summary = "Please write a summary of at least 30 letters.";
    if (wordCount < 50) errors.body = "The story needs at least 50 words before it can be published.";
    if (!photo) errors.photoId = "Please choose a photo for the story.";
  }

  if (values.publishMode === "schedule") {
    publishing.scheduledAt = dhakaInputToIso(values.scheduledAt);
    if (!publishing.scheduledAt) errors.scheduledAt = "Please choose the date and time to publish.";
    else if (new Date(publishing.scheduledAt) <= new Date(now)) errors.scheduledAt = "Please choose a time in the future.";
  }

  return { errors, photo, tagIds, authorIds, publishing };
}
