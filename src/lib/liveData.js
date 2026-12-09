import { asc, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { liveStreams } from "@/db/schema";

export async function getCurrentLiveStream() {
  const [stream] = await db.select().from(liveStreams).where(eq(liveStreams.status, "LIVE")).limit(1);
  return stream || null;
}

export async function getUpcomingStreams() {
  return db.select().from(liveStreams).where(eq(liveStreams.status, "SCHEDULED")).orderBy(asc(liveStreams.startsAt));
}

export async function getPastStreams(limit = 6) {
  return db.select().from(liveStreams).where(eq(liveStreams.status, "ENDED")).orderBy(desc(liveStreams.startsAt)).limit(limit);
}
