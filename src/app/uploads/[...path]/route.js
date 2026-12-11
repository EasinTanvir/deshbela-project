import { readFile } from "node:fs/promises";
import path from "node:path";
import { filePathFor } from "@/lib/fileStorage";

const contentTypes = {
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
};

export async function GET(request, { params }) {
  const { path: parts } = await params;
  const target = filePathFor(`/uploads/${parts.join("/")}`);
  const contentType = target && contentTypes[path.extname(target)];
  if (!contentType) return new Response("Not found", { status: 404 });

  try {
    const file = await readFile(target);
    return new Response(file, {
      headers: { "Content-Type": contentType, "Cache-Control": "public, max-age=31536000, immutable" },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
