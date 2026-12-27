import { doublePrecision, integer, pgTable, primaryKey, text } from "drizzle-orm/pg-core";
import { articles } from "./articles";
import { reporterPayouts, users } from "./people";

export const earningMarks = pgTable(
  "earning_marks",
  {
    articleId: text("article_id")
      .notNull()
      .references(() => articles.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    startViews: integer("start_views").notNull().default(0),
    paidViews: integer("paid_views").notNull().default(0),
  },
  (table) => [primaryKey({ columns: [table.articleId, table.userId] })],
);

export const payoutItems = pgTable("payout_items", {
  id: text("id").primaryKey(),
  payoutId: text("payout_id")
    .notNull()
    .references(() => reporterPayouts.id, { onDelete: "cascade" }),
  articleId: text("article_id")
    .notNull()
    .references(() => articles.id, { onDelete: "cascade" }),
  fromViews: integer("from_views").notNull(),
  toViews: integer("to_views").notNull(),
  amount: doublePrecision("amount").notNull(),
});
