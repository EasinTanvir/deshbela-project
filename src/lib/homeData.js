import { and, asc, desc, eq, gte, notInArray } from "drizzle-orm";
import { db } from "@/db";
import { articles, videos } from "@/db/schema";
import { getPublishedInCategory, queryPublished } from "@/lib/articleHelpers";
import { getMainCategories } from "@/lib/siteData";
import { subscriberFirst } from "@/algorithm/subscriberRanking";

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
    orderBy: subscriberFirst,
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
  const [featured, others] = await Promise.all([
    queryPublished({ where: eq(articles.isFeatured, true) }),
    queryPublished({
      where: and(eq(articles.isBreaking, false), eq(articles.isFeatured, false)),
      orderBy: subscriberFirst,
      limit,
      offset: skip,
    }),
  ]);

  return [...featured, ...others].slice(0, limit);
}

export async function getCategorySections(perCategory = 7) {
  const mainCategories = await getMainCategories();

  return Promise.all(
    mainCategories.map(async (category) => ({
      category,
      articles: await getPublishedInCategory(category.id, { orderBy: subscriberFirst, limit: perCategory }),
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
  return db.select().from(videos).orderBy(desc(videos.publishedAt)).limit(limit);
}

export async function getMoreNews(skip = 8, limit = 60) {
  return queryPublished({ orderBy: subscriberFirst, limit, offset: skip });
}
