import { pgTable, primaryKey, text } from "drizzle-orm/pg-core";
import { isoTime } from "../columns";
import { articles, categories } from "./articles";
import { users } from "./people";

export const comments = pgTable("comments", {
  id: text("id").primaryKey(),
  articleId: text("article_id")
    .notNull()
    .references(() => articles.id, { onDelete: "cascade" }),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  parentId: text("parent_id"),
  body: text("body").notNull(),
  status: text("status").notNull().default("APPROVED"),
  createdAt: isoTime("created_at").notNull(),
});

export const reactions = pgTable(
  "reactions",
  {
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    articleId: text("article_id")
      .notNull()
      .references(() => articles.id, { onDelete: "cascade" }),
    type: text("type").notNull(),
    createdAt: isoTime("created_at").notNull(),
  },
  (table) => [primaryKey({ columns: [table.userId, table.articleId] })],
);

export const bookmarks = pgTable(
  "bookmarks",
  {
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    articleId: text("article_id")
      .notNull()
      .references(() => articles.id, { onDelete: "cascade" }),
    createdAt: isoTime("created_at").notNull(),
  },
  (table) => [primaryKey({ columns: [table.userId, table.articleId] })],
);

export const categoryPreferences = pgTable(
  "category_preferences",
  {
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    categoryId: text("category_id")
      .notNull()
      .references(() => categories.id, { onDelete: "cascade" }),
  },
  (table) => [primaryKey({ columns: [table.userId, table.categoryId] })],
);

export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: text("id").primaryKey(),
  userId: text("user_id").references(() => users.id, { onDelete: "set null" }),
  email: text("email").notNull().unique(),
  status: text("status").notNull().default("ACTIVE"),
  subscribedAt: isoTime("subscribed_at").notNull(),
});

export const pushSubscriptions = pgTable("push_subscriptions", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  endpoint: text("endpoint").notNull(),
  createdAt: isoTime("created_at").notNull(),
});
