import { createHash } from "node:crypto";
import { inArray } from "drizzle-orm";
import { db } from "@/db";
import { translations } from "@/db/schema";
import { translateToBangla } from "@/lib/ai/translateText";
import { googleTranslate } from "@/lib/googleTranslate";

const LANGUAGE = "bn";
const GROUP_SIZE = 40;

function keyFor(text) {
  return createHash("sha256").update(`${LANGUAGE}:${text}`).digest("hex");
}

export async function getBanglaText(texts) {
  const keys = new Map(texts.map((text) => [keyFor(text), text]));
  const saved = await db
    .select({ id: translations.id, text: translations.text })
    .from(translations)
    .where(inArray(translations.id, [...keys.keys()]))
    .catch(() => []);

  const result = {};
  for (const row of saved) result[keys.get(row.id)] = row.text;

  const missing = texts.filter((text) => !(text in result));
  for (let start = 0; start < missing.length; start += GROUP_SIZE) {
    const group = missing.slice(start, start + GROUP_SIZE);
    const translated = await googleTranslate(group).catch(() => translateToBangla(group));
    const rows = group
      .map((source, index) => ({ id: keyFor(source), language: LANGUAGE, source, text: translated[index] }))
      .filter((row) => row.text);
    if (!rows.length) continue;
    await db.insert(translations).values(rows).onConflictDoNothing().catch(() => {});
    for (const row of rows) result[row.source] = row.text;
  }
  return result;
}
