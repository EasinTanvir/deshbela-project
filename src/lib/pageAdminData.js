import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { pages } from "@/db/schema";

export async function getPagesForAdmin() {
  return db
    .select({ id: pages.id, title: pages.title, slug: pages.slug, updatedAt: pages.updatedAt })
    .from(pages)
    .orderBy(asc(pages.id));
}

export async function getPageForEdit(pageId) {
  const [page] = await db.select().from(pages).where(eq(pages.id, pageId)).limit(1);
  return page || null;
}

export async function updatePage(pageId, { title, body, metaTitle, metaDescription }, now) {
  const updated = await db
    .update(pages)
    .set({ title, body, metaTitle, metaDescription, updatedAt: now })
    .where(eq(pages.id, pageId))
    .returning({ id: pages.id });
  return updated.length > 0;
}
