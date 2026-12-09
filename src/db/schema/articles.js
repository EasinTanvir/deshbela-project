import { boolean, index, integer, pgTable, primaryKey, text } from "drizzle-orm/pg-core";
import { isoTime } from "../columns";
import { users } from "./people";

export const categories = pgTable("categories", {
  id: text("id").primaryKey(),
  parentId: text("parent_id"),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
});

export const tags = pgTable("tags", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
});

export const articles = pgTable(
  "articles",
  {
    id: text("id").primaryKey(),
    categoryId: text("category_id").references(() => categories.id),
    title: text("title").notNull(),
    slug: text("slug").notNull().unique(),
    metaTitle: text("meta_title"),
    metaDescription: text("meta_description").notNull().default(""),
    body: text("body").notNull().default(""),
    featuredImageId: text("featured_image_id"),
    image: text("image"),
    imageAlt: text("image_alt").notNull().default(""),
    status: text("status").notNull().default("DRAFT"),
    isBreaking: boolean("is_breaking").notNull().default(false),
    breakingPriority: integer("breaking_priority").notNull().default(0),
    isFeatured: boolean("is_featured").notNull().default(false),
    isMembersOnly: boolean("is_members_only").notNull().default(false),
    viewCount: integer("view_count").notNull().default(0),
    publishedAt: isoTime("published_at"),
    scheduledAt: isoTime("scheduled_at"),
    submittedById: text("submitted_by_id").references(() => users.id),
    createdAt: isoTime("created_at").notNull(),
    updatedAt: isoTime("updated_at").notNull(),
  },
  (table) => [index("articles_status_idx").on(table.status), index("articles_category_idx").on(table.categoryId)],
);

export const articleAuthors = pgTable(
  "article_authors",
  {
    articleId: text("article_id")
      .notNull()
      .references(() => articles.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    position: integer("position").notNull().default(1),
  },
  (table) => [primaryKey({ columns: [table.articleId, table.userId] })],
);

export const articleTags = pgTable(
  "article_tags",
  {
    articleId: text("article_id")
      .notNull()
      .references(() => articles.id, { onDelete: "cascade" }),
    tagId: text("tag_id")
      .notNull()
      .references(() => tags.id, { onDelete: "cascade" }),
  },
  (table) => [primaryKey({ columns: [table.articleId, table.tagId] })],
);

export const editorialReviews = pgTable("editorial_reviews", {
  id: text("id").primaryKey(),
  articleId: text("article_id")
    .notNull()
    .references(() => articles.id, { onDelete: "cascade" }),
  editorId: text("editor_id")
    .notNull()
    .references(() => users.id),
  decision: text("decision").notNull(),
  comment: text("comment"),
  reviewedAt: isoTime("reviewed_at").notNull(),
});

export const sponsoredContent = pgTable("sponsored_content", {
  id: text("id").primaryKey(),
  articleId: text("article_id")
    .notNull()
    .references(() => articles.id, { onDelete: "cascade" }),
  sponsorName: text("sponsor_name").notNull(),
  amount: integer("amount").notNull().default(0),
  startDate: text("start_date").notNull(),
  endDate: text("end_date").notNull(),
});
