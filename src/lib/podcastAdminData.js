import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { podcastEpisodes } from "@/db/schema";
import nextId from "@/lib/nextId";

export async function getEpisodesForAdmin() {
  return db.select().from(podcastEpisodes).orderBy(desc(podcastEpisodes.publishedAt));
}

export async function getEpisodeForAdmin(episodeId) {
  const [episode] = await db.select().from(podcastEpisodes).where(eq(podcastEpisodes.id, episodeId)).limit(1);
  return episode || null;
}

export async function saveEpisode({ id, title, audioUrl, duration, publishedAt }) {
  if (id) {
    const changes = publishedAt ? { title, audioUrl, duration, publishedAt } : { title, audioUrl, duration };
    await db.update(podcastEpisodes).set(changes).where(eq(podcastEpisodes.id, id));
    return;
  }

  await db.insert(podcastEpisodes).values({
    id: await nextId(podcastEpisodes, "ep"),
    title,
    audioUrl,
    audioMediaId: null,
    duration,
    publishedAt: publishedAt || new Date().toISOString(),
  });
}

export async function deleteEpisode(episodeId) {
  await db.delete(podcastEpisodes).where(eq(podcastEpisodes.id, episodeId));
}
