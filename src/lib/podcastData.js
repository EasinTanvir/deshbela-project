import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { media, podcastEpisodes } from "@/db/schema";

export async function getPodcastEpisodes() {
  const rows = await db
    .select({ episode: podcastEpisodes, audioUrl: media.file })
    .from(podcastEpisodes)
    .leftJoin(media, eq(media.id, podcastEpisodes.audioMediaId))
    .orderBy(desc(podcastEpisodes.publishedAt));

  return rows.map(({ episode, audioUrl }) => ({ ...episode, audioUrl: episode.audioUrl || audioUrl || null }));
}
