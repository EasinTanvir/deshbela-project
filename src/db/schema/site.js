import { integer, jsonb, pgTable, text } from "drizzle-orm/pg-core";
import { isoTime } from "../columns";

export const siteSettings = pgTable("site_settings", {
  key: text("key").primaryKey(),
  value: jsonb("value").notNull(),
});

export const pages = pgTable("pages", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  body: text("body").notNull().default(""),
  metaTitle: text("meta_title").notNull().default(""),
  metaDescription: text("meta_description").notNull().default(""),
  updatedAt: isoTime("updated_at").notNull(),
});

export const adPlacements = pgTable("ad_placements", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  size: text("size").notNull(),
  where: text("where_shown").notNull(),
});

export const advertisements = pgTable("advertisements", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  type: text("type").notNull(),
  placement: text("placement").notNull(),
  imageUrl: text("image_url"),
  targetUrl: text("target_url"),
  adsenseSlotId: text("adsense_slot_id"),
  startDate: text("start_date").notNull(),
  endDate: text("end_date").notNull(),
  status: text("status").notNull().default("ACTIVE"),
});

export const advertiserInquiries = pgTable("advertiser_inquiries", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull().default(""),
  message: text("message").notNull(),
  status: text("status").notNull().default("NEW"),
  createdAt: isoTime("created_at").notNull(),
});

export const contactMessages = pgTable("contact_messages", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  createdAt: isoTime("created_at").notNull(),
});

export const adScripts = pgTable("ad_scripts", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  code: text("code").notNull(),
  page: text("page").notNull().default("home"),
  position: text("position").notNull().default("side"),
  adCount: integer("ad_count").notNull().default(1),
  everyParagraphs: integer("every_paragraphs").notNull().default(1),
  status: text("status").notNull().default("ACTIVE"),
  updatedAt: isoTime("updated_at").notNull(),
});

export const translations = pgTable("translations", {
  id: text("id").primaryKey(),
  language: text("language").notNull(),
  source: text("source").notNull(),
  text: text("text").notNull(),
});
