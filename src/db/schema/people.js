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
