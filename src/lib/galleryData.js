import { asc, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { galleries, galleryItems, media, users } from "@/db/schema";
import { nameToSlug } from "@/lib/articleHelpers";
import { resolveImage } from "@/lib/imageValue";

async function getSortedGalleries() {
  const [galleryRows, photoRows] = await Promise.all([
    db.select().from(galleries).orderBy(desc(galleries.createdAt)),
    db
      .select({ item: galleryItems, photo: media, photographer: users.name })
      .from(galleryItems)
      .innerJoin(media, eq(media.id, galleryItems.mediaId))
      .leftJoin(users, eq(users.id, media.uploadedById))
      .orderBy(asc(galleryItems.position)),
  ]);

  return galleryRows.map((gallery) => {
    const photos = photoRows
      .filter((row) => row.item.galleryId === gallery.id)
      .map((row) => ({
        ...row.photo,
        file: resolveImage(row.photo.file),
        position: row.item.position,
        photographer: row.photographer || null,
      }));
    return { ...gallery, slug: nameToSlug(gallery.title), photos, cover: photos[0] };
  });
}

export async function getAllGalleries() {
  return getSortedGalleries();
}

export async function getGallerySlugs() {
  const rows = await db.select({ title: galleries.title }).from(galleries);
  return rows.map((gallery) => nameToSlug(gallery.title));
}

export async function getGalleryBySlug(slug) {
  return (await getSortedGalleries()).find((gallery) => gallery.slug === slug) || null;
}

export async function getOtherGalleries(galleryId, limit = 3) {
  return (await getSortedGalleries()).filter((gallery) => gallery.id !== galleryId).slice(0, limit);
}
