import { and, desc, eq, inArray, lte, or, sql } from "drizzle-orm";
import { cache } from "react";
import { db } from "@/db";
import { articles, categories } from "@/db/schema";
import { resolveImage } from "@/lib/imageValue";

export function toArticle(row) {
  return { ...row.article, image: resolveImage(row.article.image), category: row.category || undefined };
}

export async function queryArticles({ where, orderBy = [desc(articles.publishedAt)], limit, offset } = {}) {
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

const publishDueArticles = cache(async () => {
  const now = new Date().toISOString();
  await db
    .update(articles)
    .set({ status: "PUBLISHED", publishedAt: sql`${articles.scheduledAt}`, scheduledAt: null })
    .where(and(eq(articles.status, "SCHEDULED"), lte(articles.scheduledAt, now)));
});

export async function queryPublished({ where, ...options } = {}) {
  await publishDueArticles();
  const published = eq(articles.status, "PUBLISHED");
  return queryArticles({ where: where ? and(published, where) : published, ...options });
}

export async function getCategoryWithChildrenIds(categoryId) {
  const rows = await db
    .select({ id: categories.id })
    .from(categories)
    .where(or(eq(categories.id, categoryId), eq(categories.parentId, categoryId)));
  return rows.map((row) => row.id);
}

export async function getPublishedInCategory(categoryId, options = {}) {
  const categoryIds = await getCategoryWithChildrenIds(categoryId);
  return queryPublished({ where: inArray(articles.categoryId, categoryIds), ...options });
}

export function nameToSlug(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
