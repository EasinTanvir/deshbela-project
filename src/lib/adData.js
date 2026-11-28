import adPlacements from "@/data/adPlacements";
import advertisements from "@/data/advertisements";
import nextId from "@/lib/nextId";

export async function getBannerPlacements() {
  return adPlacements
    .filter((placement) => placement.size !== "Full story")
    .map((placement) => ({ id: placement.id, name: placement.name, size: placement.size }));
}

export async function getAdvertisements() {
  return advertisements
    .map((ad) => ({ ...ad, placementName: adPlacements.find((item) => item.id === ad.placement)?.name || "Unknown" }))
    .sort((a, b) => b.startDate.localeCompare(a.startDate));
}

export async function addAdvertisement(values) {
  advertisements.push({ id: nextId(advertisements, "ad"), ...values, status: "ACTIVE" });
}

export async function setAdvertisementStatus(adId, status) {
  const ad = advertisements.find((item) => item.id === adId);
  if (ad) ad.status = status;
}

export async function deleteAdvertisement(adId) {
  const index = advertisements.findIndex((item) => item.id === adId);
  if (index !== -1) advertisements.splice(index, 1);
}
