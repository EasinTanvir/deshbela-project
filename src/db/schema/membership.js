import { integer, pgTable, text } from "drizzle-orm/pg-core";
import { isoTime } from "../columns";
import { users } from "./people";

export const membershipPlans = pgTable("membership_plans", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  price: integer("price").notNull(),
  durationDays: integer("duration_days").notNull(),
});

export const memberships = pgTable("memberships", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  planId: text("plan_id")
    .notNull()
    .references(() => membershipPlans.id),
  status: text("status").notNull(),
  startDate: text("start_date").notNull(),
  endDate: text("end_date").notNull(),
});

export const payments = pgTable("payments", {
  id: text("id").primaryKey(),
  membershipId: text("membership_id")
    .notNull()
    .references(() => memberships.id, { onDelete: "cascade" }),
  amount: integer("amount").notNull(),
  gatewayRef: text("gateway_ref").notNull(),
  status: text("status").notNull(),
  paidAt: isoTime("paid_at"),
});
