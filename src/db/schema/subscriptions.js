import { boolean, integer, pgTable, text } from "drizzle-orm/pg-core";
import { isoTime } from "../columns";
import { users } from "./people";

export const reporterSubscriptions = pgTable("reporter_subscriptions", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .unique()
    .references(() => users.id, { onDelete: "cascade" }),
  plan: text("plan").notNull(),
  startsAt: isoTime("starts_at").notNull(),
  endsAt: isoTime("ends_at").notNull(),
  autoRenew: boolean("auto_renew").notNull().default(false),
  createdAt: isoTime("created_at").notNull(),
  updatedAt: isoTime("updated_at").notNull(),
});

export const subscriptionDiscounts = pgTable("subscription_discounts", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  kind: text("kind").notNull(),
  amount: integer("amount").notNull(),
  plan: text("plan").notNull().default("ALL"),
  startsAt: isoTime("starts_at").notNull(),
  endsAt: isoTime("ends_at").notNull(),
  status: text("status").notNull().default("ACTIVE"),
  createdBy: text("created_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: isoTime("created_at").notNull(),
});

export const subscriptionPayments = pgTable("subscription_payments", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  plan: text("plan").notNull(),
  tranId: text("tran_id").notNull().unique(),
  listPrice: integer("list_price").notNull(),
  discountAmount: integer("discount_amount").notNull().default(0),
  amount: integer("amount").notNull(),
  discountId: text("discount_id").references(() => subscriptionDiscounts.id, { onDelete: "set null" }),
  discountLabel: text("discount_label").notNull().default(""),
  status: text("status").notNull().default("PENDING"),
  periodStart: isoTime("period_start"),
  periodEnd: isoTime("period_end"),
  valId: text("val_id"),
  bankTranId: text("bank_tran_id"),
  cardType: text("card_type"),
  failReason: text("fail_reason").notNull().default(""),
  createdAt: isoTime("created_at").notNull(),
  paidAt: isoTime("paid_at"),
});
