import { eq } from "drizzle-orm";
import { db } from "@/db";
import { pages } from "@/db/schema";

function toBlocks(body) {
  return body.split("\n\n").map((text) =>
    text.startsWith("## ") ? { type: "heading", text: text.slice(3) } : { type: "paragraph", text }
  );
}

export async function getPageBySlug(slug) {
  const [page] = await db.select().from(pages).where(eq(pages.slug, slug)).limit(1);
  if (!page) return null;

  return { ...page, blocks: toBlocks(page.body) };
}
