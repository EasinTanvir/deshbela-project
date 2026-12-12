import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { liveStreams } from "@/db/schema";
import nextId from "@/lib/nextId";

export async function getStreamsForAdmin() {
  return db.select().from(liveStreams).orderBy(desc(liveStreams.startsAt));
}

export async function getStreamForAdmin(streamId) {
  const [stream] = await db.select().from(liveStreams).where(eq(liveStreams.id, streamId)).limit(1);
  return stream || null;
}

async function endAllLiveStreams() {
  await db.update(liveStreams).set({ status: "ENDED", endsAt: new Date().toISOString() }).where(eq(liveStreams.status, "LIVE"));
}

export async function saveStream({ id, title, streamUrl }) {
  if (id) {
    await db.update(liveStreams).set({ title, streamUrl }).where(eq(liveStreams.id, id));
    return;
  }

  await endAllLiveStreams();

  await db.insert(liveStreams).values({
    id: await nextId(liveStreams, "live"),
    title,
    streamUrl,
    status: "LIVE",
    startsAt: new Date().toISOString(),
    endsAt: null,
  });
}

export async function setStreamStatus(streamId, status) {
  if (status === "LIVE") {
    await endAllLiveStreams();
    await db
      .update(liveStreams)
      .set({ status: "LIVE", startsAt: new Date().toISOString(), endsAt: null })
      .where(eq(liveStreams.id, streamId));
    return;
  }

  await db.update(liveStreams).set({ status: "ENDED", endsAt: new Date().toISOString() }).where(eq(liveStreams.id, streamId));
}

export async function deleteStream(streamId) {
  await db.delete(liveStreams).where(eq(liveStreams.id, streamId));
}
