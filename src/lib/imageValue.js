import { NEWS_IMAGES } from "@/constants/images";

const ASSET_PREFIX = "asset:";

export function resolveImage(value) {
  if (!value) return null;
  if (value.startsWith(ASSET_PREFIX)) return NEWS_IMAGES[value.slice(ASSET_PREFIX.length)] || null;
  return value;
}

export function storeImage(image) {
  if (!image) return null;
  if (typeof image === "string") return image;

  const entry = Object.entries(NEWS_IMAGES).find(([, asset]) => asset === image || asset.src === image.src);
  return entry ? `${ASSET_PREFIX}${entry[0]}` : null;
}
