import { db } from "@/db";
import { adPlacements } from "@/db/schema";

export async function getAdPlacements() {
  return db.select().from(adPlacements).orderBy(adPlacements.id);
}
