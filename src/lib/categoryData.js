import { asc, desc, eq, notInArray } from "drizzle-orm";
import { db } from "@/db";
import { articles, categories } from "@/db/schema";
import { getCategoryWithChildrenIds, getPublishedInCategory, queryPublished } from "@/lib/articleHelpers";

export async function getCategorySlugs() {
  return db.select({ slug: categories.slug }).from(categories);
}

export async function getCategoryBySlug(slug) {
  const [category] = await db.select().from(categories).where(eq(categories.slug, slug)).limit(1);
  if (!category) return null;

  let parentCategory = null;
  if (category.parentId) {
    [parentCategory = null] = await db.select().from(categories).where(eq(categories.id, category.parentId)).limit(1);
  }

  const mainCategory = parentCategory || category;
  const subCategories = await db
    .select()
    .from(categories)
    .where(eq(categories.parentId, mainCategory.id))
    .orderBy(asc(categories.id));

  return { ...category, parentCategory, mainCategory, subCategories };
}

export async function getCategoryNews(categoryId) {
  return getPublishedInCategory(categoryId);
}

export async function getMostReadInCategory(categoryId, limit = 5) {
  return getPublishedInCategory(categoryId, { orderBy: [desc(articles.viewCount)], limit });
}

export async function getNewsFromOtherSections(categoryId, limit = 8) {
  const categoryIds = await getCategoryWithChildrenIds(categoryId);
  return queryPublished({ where: notInArray(articles.categoryId, categoryIds), limit });
}
