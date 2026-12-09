import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { categories, videos } from "@/db/schema";
import { resolveImage } from "@/lib/imageValue";

async function getSortedVideos() {
  const rows = await db
    .select({ video: videos, category: categories })
    .from(videos)
    .leftJoin(categories, eq(categories.id, videos.categoryId))
    .orderBy(desc(videos.publishedAt));

  return rows.map(({ video, category }) => ({
    ...video,
    thumbnail: resolveImage(video.thumbnail),
    category: category || undefined,
  }));
}

export async function getAllVideos() {
  return getSortedVideos();
}

export async function getVideoSlugs() {
  const rows = await db.select({ slug: videos.slug }).from(videos);
  return rows.map((row) => row.slug);
}

export async function getVideoBySlug(slug) {
  return (await getSortedVideos()).find((video) => video.slug === slug) || null;
}

export async function getMoreVideos(video, limit = 4) {
  const others = (await getSortedVideos()).filter((item) => item.id !== video.id);
  const sameCategory = others.filter((item) => item.categoryId === video.categoryId);
  const rest = others.filter((item) => item.categoryId !== video.categoryId);

  return [...sameCategory, ...rest].slice(0, limit);
}

export async function getLatestVideos(excludeId, limit = 5) {
  return (await getSortedVideos()).filter((video) => video.id !== excludeId).slice(0, limit);
}
