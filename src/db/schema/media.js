import { integer, pgTable, primaryKey, text } from "drizzle-orm/pg-core";
import { isoTime } from "../columns";
import { categories } from "./articles";
import { users } from "./people";

export const media = pgTable("media", {
  id: text("id").primaryKey(),
  uploadedById: text("uploaded_by_id").references(() => users.id, { onDelete: "set null" }),
  type: text("type").notNull().default("IMAGE"),
  file: text("file").notNull(),
  altText: text("alt_text").notNull().default(""),
  caption: text("caption").notNull().default(""),
  sizeBytes: integer("size_bytes").notNull().default(0),
  createdAt: isoTime("created_at").notNull(),
});

export const galleries = pgTable("galleries", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  createdAt: isoTime("created_at").notNull(),
});

export const galleryItems = pgTable(
  "gallery_items",
  {
    galleryId: text("gallery_id")
      .notNull()
      .references(() => galleries.id, { onDelete: "cascade" }),
    mediaId: text("media_id")
      .notNull()
      .references(() => media.id),
    position: integer("position").notNull().default(1),
  },
  (table) => [primaryKey({ columns: [table.galleryId, table.mediaId] })],
);

export const videos = pgTable("videos", {
  id: text("id").primaryKey(),
  categoryId: text("category_id").references(() => categories.id),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  thumbnail: text("thumbnail").notNull(),
  youtubeUrl: text("youtube_url"),
  duration: text("duration").notNull().default("0:00"),
  publishedAt: isoTime("published_at").notNull(),
});

export const podcastEpisodes = pgTable("podcast_episodes", {
  id: text("id").primaryKey(),
  audioMediaId: text("audio_media_id"),
  audioUrl: text("audio_url"),
  title: text("title").notNull(),
  duration: integer("duration").notNull().default(0),
  publishedAt: isoTime("published_at").notNull(),
});

export const liveStreams = pgTable("live_streams", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  streamUrl: text("stream_url").notNull(),
  status: text("status").notNull(),
  startsAt: isoTime("starts_at").notNull(),
  endsAt: isoTime("ends_at"),
});
