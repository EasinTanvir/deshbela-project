import { deleteImage } from "@/lib/imageStorage";
import { count, desc, eq, isNotNull } from "drizzle-orm";
import { db } from "@/db";
import { articles, galleryItems, media, users } from "@/db/schema";
import nextId from "@/lib/nextId";

async function timesUsed(mediaId) {
  const [inArticles] = await db.select({ total: count() }).from(articles).where(eq(articles.featuredImageId, mediaId));
  const [inGalleries] = await db.select({ total: count() }).from(galleryItems).where(eq(galleryItems.mediaId, mediaId));
  return inArticles.total + inGalleries.total;
}

async function countUses() {
  const [inArticles, inGalleries] = await Promise.all([
    db
      .select({ mediaId: articles.featuredImageId, total: count() })
      .from(articles)
      .where(isNotNull(articles.featuredImageId))
      .groupBy(articles.featuredImageId),
    db.select({ mediaId: galleryItems.mediaId, total: count() }).from(galleryItems).groupBy(galleryItems.mediaId),
  ]);

  const totals = new Map();
  [...inArticles, ...inGalleries].forEach((row) => totals.set(row.mediaId, (totals.get(row.mediaId) || 0) + row.total));
  return totals;
}

export async function getMediaLibrary() {
  const [rows, totals] = await Promise.all([
    db
      .select({ item: media, uploaderName: users.name })
      .from(media)
      .leftJoin(users, eq(users.id, media.uploadedById))
      .orderBy(desc(media.createdAt)),
    countUses(),
  ]);

  return rows.map(({ item, uploaderName }) => ({
    ...item,
    uploaderName: uploaderName || "Unknown",
    usedIn: totals.get(item.id) || 0,
  }));
}

export async function addLibraryMedia(userId, { file, altText, caption, sizeBytes }, now) {
  const id = await nextId(media, "media");
  await db.insert(media).values({
    id,
    uploadedById: userId,
    type: "IMAGE",
    file,
    altText,
    caption,
    sizeBytes,
    createdAt: now,
  });
  return { id, file, altText };
}

export async function deleteLibraryMedia(mediaId) {
  const [existing] = await db.select({ id: media.id }).from(media).where(eq(media.id, mediaId)).limit(1);
  if (!existing || (await timesUsed(mediaId)) > 0) return false;

  const [item] = await db.select({ file: media.file }).from(media).where(eq(media.id, mediaId)).limit(1);
  await db.delete(media).where(eq(media.id, mediaId));
  await deleteImage(item.file);
  return true;
}
