import { boolean, doublePrecision, integer, jsonb, pgTable, text } from "drizzle-orm/pg-core";
import { isoTime } from "../columns";

export const roles = pgTable("roles", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  permissions: jsonb("permissions").notNull().default([]),
});

export const users = pgTable("users", {
  id: text("id").primaryKey(),
  roleId: text("role_id")
    .notNull()
    .references(() => roles.id),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  twoFactorEnabled: boolean("two_factor_enabled").notNull().default(false),
  status: text("status").notNull().default("ACTIVE"),
  createdAt: isoTime("created_at").notNull(),
});

export const reporterProfiles = pgTable("reporter_profiles", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .unique()
    .references(() => users.id, { onDelete: "cascade" }),
  designation: text("designation").notNull().default(""),
  bio: text("bio").notNull().default(""),
  photoUrl: text("photo_url"),
  payAmount: doublePrecision("pay_amount").notNull().default(0),
  payViews: integer("pay_views").notNull().default(1000),
});

export const reporterApplications = pgTable("reporter_applications", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  phone: text("phone").notNull(),
  topics: text("topics").notNull(),
  bio: text("bio").notNull(),
  sampleLink: text("sample_link").notNull().default(""),
  photoUrl: text("photo_url"),
  status: text("status").notNull().default("PENDING"),
  reviewNote: text("review_note").notNull().default(""),
  reviewedBy: text("reviewed_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: isoTime("created_at").notNull(),
  reviewedAt: isoTime("reviewed_at"),
});

export const reporterPayouts = pgTable("reporter_payouts", {
  id: text("id").primaryKey(),
  reporterId: text("reporter_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  amount: doublePrecision("amount").notNull(),
  note: text("note").notNull().default(""),
  recordedBy: text("recorded_by").references(() => users.id, { onDelete: "set null" }),
  paidAt: isoTime("paid_at").notNull(),
});

export const reporterMessages = pgTable("reporter_messages", {
  id: text("id").primaryKey(),
  reporterId: text("reporter_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  senderId: text("sender_id").references(() => users.id, { onDelete: "set null" }),
  subject: text("subject").notNull(),
  body: text("body").notNull(),
  emailed: boolean("emailed").notNull().default(false),
  createdAt: isoTime("created_at").notNull(),
});
