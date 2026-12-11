import { count, eq } from "drizzle-orm";
import { db } from "@/db";
import { articles, galleryItems, media } from "@/db/schema";
import { deleteStoredFile } from "@/lib/fileStorage";

export async function removeMediaIfUnused(mediaId) {
  if (!mediaId) return;

  const [inArticles] = await db.select({ total: count() }).from(articles).where(eq(articles.featuredImageId, mediaId));
  const [inGalleries] = await db.select({ total: count() }).from(galleryItems).where(eq(galleryItems.mediaId, mediaId));
  if (inArticles.total + inGalleries.total > 0) return;

  const [item] = await db.select({ file: media.file }).from(media).where(eq(media.id, mediaId)).limit(1);
  if (!item) return;
  await db.delete(media).where(eq(media.id, mediaId));
  await deleteStoredFile(item.file);
}
