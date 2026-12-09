import { desc, eq, ne } from "drizzle-orm";
import { db } from "@/db";
import { adPlacements, advertisements } from "@/db/schema";
import { resolveImage, storeImage } from "@/lib/imageValue";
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
    imageUrl: resolveImage(ad.imageUrl),
    placementName: placementName || "Unknown",
  }));
}

export async function addAdvertisement(values) {
  await db.insert(advertisements).values({
    id: await nextId(advertisements, "ad"),
    ...values,
    imageUrl: storeImage(values.imageUrl),
    status: "ACTIVE",
  });
}

export async function setAdvertisementStatus(adId, status) {
  await db.update(advertisements).set({ status }).where(eq(advertisements.id, adId));
}

export async function deleteAdvertisement(adId) {
  await db.delete(advertisements).where(eq(advertisements.id, adId));
}
