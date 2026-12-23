import { desc, eq } from "drizzle-orm";
import { unstable_cache } from "next/cache";
import { db } from "@/db";
import { liveStreams } from "@/db/schema";

export async function getCurrentLiveStream() {
  const [stream] = await db.select().from(liveStreams).where(eq(liveStreams.status, "LIVE")).limit(1);
  return stream || null;
}

export const LIVE_TAG = "live-stream";

export const isStreamLive = unstable_cache(async () => Boolean(await getCurrentLiveStream()), ["stream-live"], {
  tags: [LIVE_TAG],
  revalidate: 300,
});

export async function getPastStreams(limit = 6) {
  return db.select().from(liveStreams).where(eq(liveStreams.status, "ENDED")).orderBy(desc(liveStreams.startsAt)).limit(limit);
}
