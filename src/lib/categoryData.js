import { desc, notInArray } from "drizzle-orm";
import { db } from "@/db";
import { articles, categories } from "@/db/schema";
import { getCategoryWithChildrenIds, getPublishedInCategory, queryPublished } from "@/lib/articleHelpers";
import { getAllCategories } from "@/lib/siteData";
import { subscriberFirst } from "@/algorithm/subscriberRanking";

export async function getCategorySlugs() {
  return db.select({ slug: categories.slug }).from(categories);
}

export async function getCategoryBySlug(slug) {
  const all = await getAllCategories();
  const category = all.find((item) => item.slug === slug);
  if (!category) return null;

  const parentCategory = category.parentId ? all.find((item) => item.id === category.parentId) || null : null;
  const mainCategory = parentCategory || category;
  const subCategories = all.filter((item) => item.parentId === mainCategory.id);

  return { ...category, parentCategory, mainCategory, subCategories };
}

export async function getCategoryNews(categoryId) {
  return getPublishedInCategory(categoryId, { orderBy: subscriberFirst });
}

export async function getMostReadInCategory(categoryId, limit = 5) {
  return getPublishedInCategory(categoryId, { orderBy: [desc(articles.viewCount)], limit });
}

export async function getNewsFromOtherSections(categoryId, limit = 8) {
  const categoryIds = await getCategoryWithChildrenIds(categoryId);
  return queryPublished({ where: notInArray(articles.categoryId, categoryIds), limit });
}
