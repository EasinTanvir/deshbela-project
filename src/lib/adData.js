import { deleteImage } from "@/lib/imageStorage";
import { and, desc, eq, gte, inArray, lte, ne } from "drizzle-orm";
import { db } from "@/db";
import { adPlacements, advertisements } from "@/db/schema";
import nextId from "@/lib/nextId";

export async function getBannerPlacements() {
  const rows = await db.select().from(adPlacements).where(ne(adPlacements.size, "Full story")).orderBy(adPlacements.id);
  return rows.map((placement) => ({ id: placement.id, name: placement.name, size: placement.size }));
}

export async function getAdvertisements() {
  const rows = await db
    .select({ ad: advertisements, placementName: adPlacements.name })
    .from(advertisements)
    .leftJoin(adPlacements, eq(adPlacements.id, advertisements.placement))
    .orderBy(desc(advertisements.startDate));

  return rows.map(({ ad, placementName }) => ({
    ...ad,
    placementName: placementName || "Unknown",
  }));
}

export async function addAdvertisement(values) {
  await db.insert(advertisements).values({
    id: await nextId(advertisements, "ad"),
    ...values,
    imageUrl: values.imageUrl,
    status: "ACTIVE",
  });
}

export async function setAdvertisementStatus(adId, status) {
  await db.update(advertisements).set({ status }).where(eq(advertisements.id, adId));
}

export async function deleteAdvertisement(adId) {
  const [ad] = await db.select({ imageUrl: advertisements.imageUrl }).from(advertisements).where(eq(advertisements.id, adId)).limit(1);
  await db.delete(advertisements).where(eq(advertisements.id, adId));
  if (ad) await deleteImage(ad.imageUrl);
}

export async function getActiveAd(placementIds) {
  const today = new Date().toISOString().slice(0, 10);
  const rows = await db
    .select()
    .from(advertisements)
    .where(
      and(
        inArray(advertisements.placement, placementIds),
        eq(advertisements.status, "ACTIVE"),
        eq(advertisements.type, "IMAGE"),
        lte(advertisements.startDate, today),
        gte(advertisements.endDate, today),
      ),
    )
    .orderBy(desc(advertisements.startDate))
    .limit(1);

  return rows[0] || null;
}
