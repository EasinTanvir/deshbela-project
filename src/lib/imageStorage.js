import { edgeStoreRouter } from "@/lib/edgestoreRouter";

const STORE_ORIGIN = "https://files.edgestore.dev/";
const images = edgeStoreRouter.client.publicImages;

export function isStoredImage(url) {
  return typeof url === "string" && url.startsWith(STORE_ORIGIN);
}

export async function saveImage(upload) {
  const blob = new Blob([upload.bytes], { type: upload.type });
  const file = await images.upload({ content: { blob, extension: upload.extension } });
  return file.url;
}

export async function confirmImage(url) {
  if (!isStoredImage(url)) return false;
  try {
    await images.confirm({ url });
    return true;
  } catch {
    return false;
  }
}

export async function deleteImage(url) {
  if (!isStoredImage(url)) return;
  try {
    await images.delete({ url });
  } catch {
    return;
  }
}
