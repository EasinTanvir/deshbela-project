import { and, asc, desc, eq, gte, isNull, notInArray } from "drizzle-orm";
import { db } from "@/db";
import { articles, categories, videos } from "@/db/schema";
import { getPublishedInCategory, queryPublished } from "@/lib/articleHelpers";
import { resolveImage } from "@/lib/imageValue";

const HOURS_48 = 48 * 60 * 60 * 1000;

export async function getBreakingNews(limit = 5) {
  return queryPublished({ where: eq(articles.isBreaking, true), orderBy: [asc(articles.breakingPriority)], limit });
}

export async function getTickerHeadlines(limit = 10) {
  const breaking = await getBreakingNews();
  const breakingIds = breaking.map((article) => article.id);
  const latest = await queryPublished({
    where: breakingIds.length > 0 ? notInArray(articles.id, breakingIds) : undefined,
    limit,
  });

  return [...breaking, ...latest].slice(0, limit);
}

export async function getTopStories(limit = 4) {
  return queryPublished({
    where: and(eq(articles.isBreaking, false), eq(articles.isFeatured, false)),
    limit,
  });
}

export async function getTrending(limit = 5) {
  const [newest] = await queryPublished({ limit: 1 });
  if (!newest) return [];

  const since = new Date(new Date(newest.publishedAt).getTime() - HOURS_48).toISOString();
  return queryPublished({
    where: gte(articles.publishedAt, since),
    orderBy: [desc(articles.viewCount)],
    limit,
  });
}

export async function getFeatured(limit = 7, skip = 4) {
  const featured = await queryPublished({ where: eq(articles.isFeatured, true) });
  const others = await queryPublished({
    where: and(eq(articles.isBreaking, false), eq(articles.isFeatured, false)),
    limit,
    offset: skip,
  });

  return [...featured, ...others].slice(0, limit);
}

export async function getCategorySections(perCategory = 7) {
  const mainCategories = await db.select().from(categories).where(isNull(categories.parentId)).orderBy(asc(categories.id));

  return Promise.all(
    mainCategories.map(async (category) => ({
      category,
      articles: await getPublishedInCategory(category.id, { limit: perCategory }),
    })),
  );
}

export async function getPopular(limit = 5) {
  return queryPublished({ orderBy: [desc(articles.viewCount)], limit });
}

export async function getLatest(limit = 8) {
  return queryPublished({ limit });
}

export async function getVideos(limit = 4) {
  const rows = await db.select().from(videos).orderBy(desc(videos.publishedAt)).limit(limit);
  return rows.map((video) => ({ ...video, thumbnail: resolveImage(video.thumbnail) }));
}

export async function getMoreNews(skip = 8, limit = 60) {
  return queryPublished({ limit, offset: skip });
}
