import { and, desc, eq, inArray, lte, sql } from "drizzle-orm";
import { cache } from "react";
import { db } from "@/db";
import { articles, categories } from "@/db/schema";
import { getAllCategories } from "@/lib/siteData";

const EXCERPT_LENGTH = 220;

function makeExcerpt(body) {
  const text = body
    .split("\n\n")
    .filter((paragraph) => !paragraph.startsWith("## "))
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= EXCERPT_LENGTH) return text;
  return `${text.slice(0, EXCERPT_LENGTH).replace(/\s+\S*$/, "")}...`;
}

export function toArticle(row) {
  return {
    ...row.article,
    image: row.article.image,
    excerpt: makeExcerpt(row.article.body),
    category: row.category || undefined,
  };
}

const PUBLISH_CHECK_GAP = 30 * 1000;
let lastPublishCheck = 0;

export const publishDueArticles = cache(async () => {
  if (Date.now() - lastPublishCheck < PUBLISH_CHECK_GAP) return;
  lastPublishCheck = Date.now();
  const now = new Date().toISOString();
  await db
    .update(articles)
    .set({ status: "PUBLISHED", publishedAt: sql`${articles.scheduledAt}`, scheduledAt: null })
    .where(and(eq(articles.status, "SCHEDULED"), lte(articles.scheduledAt, now)));
});

export async function queryArticles({ where, orderBy = [desc(articles.publishedAt)], limit, offset } = {}) {
  await publishDueArticles();
  let query = db
    .select({ article: articles, category: categories })
    .from(articles)
    .leftJoin(categories, eq(categories.id, articles.categoryId))
    .where(where)
    .orderBy(...orderBy);

  if (limit !== undefined) query = query.limit(limit);
  if (offset) query = query.offset(offset);

  return (await query).map(toArticle);
}

export async function queryPublished({ where, ...options } = {}) {
  const published = eq(articles.status, "PUBLISHED");
  return queryArticles({ where: where ? and(published, where) : published, ...options });
}

export async function getCategoryWithChildrenIds(categoryId) {
  const all = await getAllCategories();
  return all.filter((item) => item.id === categoryId || item.parentId === categoryId).map((item) => item.id);
}

export async function getPublishedInCategory(categoryId, options = {}) {
  const categoryIds = await getCategoryWithChildrenIds(categoryId);
  return queryPublished({ where: inArray(articles.categoryId, categoryIds), ...options });
}

export async function makeUniqueSlug(title, exceptArticleId) {
  const base = nameToSlug(title) || "article";
  const rows = await db.select({ id: articles.id, slug: articles.slug }).from(articles);

  const current = rows.find((row) => row.id === exceptArticleId);
  if (current && (current.slug === base || new RegExp(`^${base}-\\d+$`).test(current.slug))) return current.slug;

  const taken = new Set(rows.filter((row) => row.id !== exceptArticleId).map((row) => row.slug));
  let slug = base;
  let number = 2;
  while (taken.has(slug)) {
    slug = `${base}-${number}`;
    number += 1;
  }
  return slug;
}

export function nameToSlug(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
