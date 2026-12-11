import { randomBytes } from "node:crypto";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

export const UPLOAD_ROOT = path.join(process.cwd(), "uploads");
const URL_PREFIX = "/uploads/";

export async function saveUpload(upload, folder) {
  const name = `${Date.now()}-${randomBytes(6).toString("hex")}.${upload.extension}`;
  const directory = path.join(UPLOAD_ROOT, folder);
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, name), upload.bytes);
  return `${URL_PREFIX}${folder}/${name}`;
}

export function isStoredFile(url) {
  return typeof url === "string" && url.startsWith(URL_PREFIX);
}

export function filePathFor(url) {
  const target = path.resolve(UPLOAD_ROOT, url.slice(URL_PREFIX.length));
  return target.startsWith(UPLOAD_ROOT + path.sep) ? target : null;
}

export async function deleteStoredFile(url) {
  if (!isStoredFile(url)) return;
  const target = filePathFor(url);
  if (!target) return;
  try {
    await unlink(target);
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
}
