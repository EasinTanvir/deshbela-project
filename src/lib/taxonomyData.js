import { asc, count, eq } from "drizzle-orm";
import { db } from "@/db";
import { articles, articleTags, categories, tags } from "@/db/schema";
import nextId from "@/lib/nextId";

async function articleCountFor(categoryId) {
  const [row] = await db.select({ total: count() }).from(articles).where(eq(articles.categoryId, categoryId));
  return row.total;
}

export async function getCategoryTree() {
  const rows = await db
    .select({ category: categories, total: count(articles.id) })
    .from(categories)
    .leftJoin(articles, eq(articles.categoryId, categories.id))
    .groupBy(categories.id)
    .orderBy(asc(categories.id));

  const withCount = rows.map(({ category, total }) => ({ ...category, articleCount: total }));

  return withCount
    .filter((category) => !category.parentId)
    .map((parent) => ({
      ...parent,
      children: withCount.filter((category) => category.parentId === parent.id),
    }));
}

export async function getCategory(categoryId) {
  const [category] = await db.select().from(categories).where(eq(categories.id, categoryId)).limit(1);
  return category || null;
}

export async function isCategorySlugTaken(slug, exceptId) {
  const rows = await db.select({ id: categories.id }).from(categories).where(eq(categories.slug, slug));
  return rows.some((row) => row.id !== exceptId);
}

export async function hasSubCategories(categoryId) {
  const [row] = await db.select({ total: count() }).from(categories).where(eq(categories.parentId, categoryId));
  return row.total > 0;
}

export async function isTopCategory(categoryId) {
  const category = await getCategory(categoryId);
  return Boolean(category && !category.parentId);
}

export async function saveCategory({ id, name, slug, parentId }) {
  if (id && (await getCategory(id))) {
    await db
      .update(categories)
      .set({ name, slug, parentId: parentId || null })
      .where(eq(categories.id, id));
    return;
  }

  await db.insert(categories).values({ id: await nextId(categories, "cat"), parentId: parentId || null, name, slug });
}

export async function deleteCategory(categoryId) {
  const existing = await getCategory(categoryId);
  const isInUse = (await articleCountFor(categoryId)) > 0 || (await hasSubCategories(categoryId));
  if (!existing || isInUse) return false;

  await db.delete(categories).where(eq(categories.id, categoryId));
  return true;
}

export async function getTagsWithUse() {
  const rows = await db
    .select({ tag: tags, total: count(articleTags.articleId) })
    .from(tags)
    .leftJoin(articleTags, eq(articleTags.tagId, tags.id))
    .groupBy(tags.id)
    .orderBy(asc(tags.name));

  return rows.map(({ tag, total }) => ({ ...tag, articleCount: total }));
}

export async function getTag(tagId) {
  const [tag] = await db.select().from(tags).where(eq(tags.id, tagId)).limit(1);
  return tag || null;
}

export async function isTagSlugTaken(slug, exceptId) {
  const rows = await db.select({ id: tags.id }).from(tags).where(eq(tags.slug, slug));
  return rows.some((row) => row.id !== exceptId);
}

export async function saveTag({ id, name, slug }) {
  if (id && (await getTag(id))) {
    await db.update(tags).set({ name, slug }).where(eq(tags.id, id));
    return;
  }

  await db.insert(tags).values({ id: await nextId(tags, "tag"), name, slug });
}

export async function deleteTag(tagId) {
  await db.delete(tags).where(eq(tags.id, tagId));
}
