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

export async function saveEpisode({ id, title, audioUrl }) {
  if (id) {
    await db.update(podcastEpisodes).set({ title, audioUrl }).where(eq(podcastEpisodes.id, id));
    return;
  }

  await db.insert(podcastEpisodes).values({
    id: await nextId(podcastEpisodes, "ep"),
    title,
    audioUrl,
    audioMediaId: null,
    duration: 0,
    publishedAt: new Date().toISOString(),
  });
}

export async function deleteEpisode(episodeId) {
  await db.delete(podcastEpisodes).where(eq(podcastEpisodes.id, episodeId));
}
