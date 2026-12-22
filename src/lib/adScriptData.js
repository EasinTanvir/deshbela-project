import { desc, eq } from "drizzle-orm";
import { unstable_cache } from "next/cache";
import { db } from "@/db";
import { adScripts } from "@/db/schema";
import nextId from "@/lib/nextId";

export const AD_SCRIPTS_TAG = "ad-scripts";

const readLiveAdScripts = unstable_cache(
  () => db.select().from(adScripts).where(eq(adScripts.status, "ACTIVE")).orderBy(desc(adScripts.updatedAt)),
  ["live-ad-scripts"],
  { tags: [AD_SCRIPTS_TAG], revalidate: 3600 },
);

export async function findAdScript(size, page) {
  const live = await readLiveAdScripts();
  return live.find((script) => script.size === size && (script.pages.includes(page) || script.pages.includes("all"))) || null;
}

export async function getAdScripts() {
  return db.select().from(adScripts).orderBy(desc(adScripts.updatedAt));
}

export async function getAdScript(scriptId) {
  const [script] = await db.select().from(adScripts).where(eq(adScripts.id, scriptId)).limit(1);
  return script || null;
}

export async function saveAdScript(scriptId, values, now) {
  if (scriptId) {
    await db.update(adScripts).set({ ...values, updatedAt: now }).where(eq(adScripts.id, scriptId));
    return scriptId;
  }

  const id = await nextId(adScripts, "script");
  await db.insert(adScripts).values({ id, ...values, updatedAt: now });
  return id;
}

export async function setAdScriptStatus(scriptId, status) {
  await db.update(adScripts).set({ status }).where(eq(adScripts.id, scriptId));
}

export async function deleteAdScript(scriptId) {
  await db.delete(adScripts).where(eq(adScripts.id, scriptId));
}
