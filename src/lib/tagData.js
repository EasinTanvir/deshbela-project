import { and, desc, eq, inArray, ne, notInArray, sql } from "drizzle-orm";
import { db } from "@/db";
import { articles, articleTags, tags } from "@/db/schema";
import { queryPublished } from "@/lib/articleHelpers";

export async function getTagSlugs() {
  return db.select({ slug: tags.slug }).from(tags);
}

export async function getTagBySlug(slug) {
  const [tag] = await db.select().from(tags).where(eq(tags.slug, slug)).limit(1);
  return tag || null;
}

export async function getTagNews(tagId) {
  const links = await db.select({ articleId: articleTags.articleId }).from(articleTags).where(eq(articleTags.tagId, tagId));
  if (links.length === 0) return [];

  return queryPublished({ where: inArray(articles.id, links.map((link) => link.articleId)) });
}

export async function getPopularTags(excludeId = null, limit = 12) {
  const count = sql`count(${articles.id})`.mapWith(Number);

  return db
    .select({ id: tags.id, name: tags.name, slug: tags.slug, count })
    .from(tags)
    .innerJoin(articleTags, eq(articleTags.tagId, tags.id))
    .innerJoin(articles, and(eq(articles.id, articleTags.articleId), eq(articles.status, "PUBLISHED")))
    .where(excludeId ? ne(tags.id, excludeId) : undefined)
    .groupBy(tags.id)
    .orderBy(desc(count), tags.name)
    .limit(limit);
}

export async function getMostReadNews(excludeIds = [], limit = 5) {
  return queryPublished({
    where: excludeIds.length > 0 ? notInArray(articles.id, excludeIds) : undefined,
    orderBy: [desc(articles.viewCount)],
    limit,
  });
}
