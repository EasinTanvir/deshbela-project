import { eq } from "drizzle-orm";
import { db } from "@/db";
import { siteSettings } from "@/db/schema";

const CONFIG_KEY = "config";

const FOOTER_DEFAULTS = { copyright: "All rights reserved.", footerNote: "A Real Capita Group publication", faviconUrl: "" };

export async function readSiteConfig() {
  const [row] = await db.select().from(siteSettings).where(eq(siteSettings.key, CONFIG_KEY)).limit(1);
  return { ...FOOTER_DEFAULTS, ...row.value };
}

export async function writeSiteConfig(config) {
  await db.update(siteSettings).set({ value: config }).where(eq(siteSettings.key, CONFIG_KEY));
}
