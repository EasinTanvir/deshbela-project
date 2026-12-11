import { deleteStoredFile } from "@/lib/fileStorage";
import { count, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { articles, galleryItems, media, users } from "@/db/schema";
import { resolveImage, storeImage } from "@/lib/imageValue";
import nextId from "@/lib/nextId";

async function timesUsed(mediaId) {
  const [inArticles] = await db.select({ total: count() }).from(articles).where(eq(articles.featuredImageId, mediaId));
  const [inGalleries] = await db.select({ total: count() }).from(galleryItems).where(eq(galleryItems.mediaId, mediaId));
  return inArticles.total + inGalleries.total;
}

export async function getMediaLibrary() {
  const rows = await db
    .select({ item: media, uploaderName: users.name })
    .from(media)
    .leftJoin(users, eq(users.id, media.uploadedById))
    .orderBy(desc(media.createdAt));

  return Promise.all(
    rows.map(async ({ item, uploaderName }) => ({
      ...item,
      file: resolveImage(item.file),
      uploaderName: uploaderName || "Unknown",
      usedIn: await timesUsed(item.id),
    })),
  );
}

export async function addLibraryMedia(userId, { file, altText, caption, sizeBytes }, now) {
  const id = await nextId(media, "media");
  await db.insert(media).values({
    id,
    uploadedById: userId,
    type: "IMAGE",
    file: storeImage(file),
    altText,
    caption,
    sizeBytes,
    createdAt: now,
  });
  return { id, file: resolveImage(file), altText };
}

export async function deleteLibraryMedia(mediaId) {
  const [existing] = await db.select({ id: media.id }).from(media).where(eq(media.id, mediaId)).limit(1);
  if (!existing || (await timesUsed(mediaId)) > 0) return false;

  const [item] = await db.select({ file: media.file }).from(media).where(eq(media.id, mediaId)).limit(1);
  await db.delete(media).where(eq(media.id, mediaId));
  await deleteStoredFile(item.file);
  return true;
}
