import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { media } from "@/db/schema";

export const PHOTO_PAGE_SIZE = 8;

export async function getPhotoChoices({ uploadedById, offset = 0 } = {}) {
  const isImage = eq(media.type, "IMAGE");
  const rows = await db
    .select({ id: media.id, file: media.file, altText: media.altText })
    .from(media)
    .where(uploadedById ? and(isImage, eq(media.uploadedById, uploadedById)) : isImage)
    .orderBy(desc(media.createdAt), desc(media.id))
    .limit(PHOTO_PAGE_SIZE + 1)
    .offset(offset);

  return { photos: rows.slice(0, PHOTO_PAGE_SIZE), hasMore: rows.length > PHOTO_PAGE_SIZE };
}
