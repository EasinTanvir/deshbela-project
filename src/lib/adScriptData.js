import { and, desc, eq, ne } from "drizzle-orm";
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

export async function findAdScript(page, position) {
  const live = await readLiveAdScripts();
  return live.find((script) => script.page === page && script.position === position) || null;
}

export async function getAdScripts() {
  return db.select().from(adScripts).orderBy(desc(adScripts.updatedAt));
}

export async function getShowingAdScripts() {
  return db
    .select({ id: adScripts.id, name: adScripts.name, page: adScripts.page, position: adScripts.position })
    .from(adScripts)
    .where(eq(adScripts.status, "ACTIVE"));
}

export async function getAdScript(scriptId) {
  const [script] = await db.select().from(adScripts).where(eq(adScripts.id, scriptId)).limit(1);
  return script || null;
}

export async function findShowingInPlace(page, position, exceptId) {
  const [script] = await db
    .select({ id: adScripts.id, name: adScripts.name })
    .from(adScripts)
    .where(
      and(
        eq(adScripts.status, "ACTIVE"),
        eq(adScripts.page, page),
        eq(adScripts.position, position),
        ne(adScripts.id, exceptId || ""),
      ),
    )
    .limit(1);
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
