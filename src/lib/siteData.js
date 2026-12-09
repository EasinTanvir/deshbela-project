import { isNull } from "drizzle-orm";
import { db } from "@/db";
import { categories } from "@/db/schema";
import { readSiteConfig } from "@/lib/siteConfigStore";

export async function getSiteConfig() {
  return readSiteConfig();
}

export async function getMainCategories() {
  return db.select().from(categories).where(isNull(categories.parentId)).orderBy(categories.id);
}
