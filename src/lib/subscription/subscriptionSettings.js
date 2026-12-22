import { eq } from "drizzle-orm";
import { db } from "@/db";
import { siteSettings } from "@/db/schema";
import { DEFAULT_PRICES } from "@/lib/subscription/plans";

const SETTINGS_KEY = "subscription";

const DEFAULT_SETTINGS = { enabled: true, ...DEFAULT_PRICES, updatedAt: null, updatedBy: "" };

export async function getSubscriptionSettings() {
  const [row] = await db.select().from(siteSettings).where(eq(siteSettings.key, SETTINGS_KEY)).limit(1);
  return { ...DEFAULT_SETTINGS, ...(row ? row.value : {}) };
}

export async function saveSubscriptionSettings(changes) {
  const value = { ...(await getSubscriptionSettings()), ...changes, updatedAt: new Date().toISOString() };
  await db
    .insert(siteSettings)
    .values({ key: SETTINGS_KEY, value })
    .onConflictDoUpdate({ target: siteSettings.key, set: { value } });
  return value;
}
