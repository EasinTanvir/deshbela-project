import { readdir, rm } from "node:fs/promises";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "../src/db/schema/index.js";
import { hashPassword } from "../src/lib/passwords.js";

import adPlacements from "./seed-data/adPlacements.js";
import adScripts from "./seed-data/adScripts.js";
import categories from "./seed-data/categories.js";
import membershipPlans from "./seed-data/membershipPlans.js";
import pages from "./seed-data/pages.js";
import roles from "./seed-data/roles.js";
import siteConfig from "./seed-data/siteConfig.js";

const db = drizzle(neon(process.env.DATABASE_URL), { schema });

const adminEmail = process.env.ADMIN_EMAIL || "admin@deshbela.com";
const adminPassword = process.env.ADMIN_PASSWORD || "Admin@12345";

const admin = {
  id: "user-admin",
  roleId: "role-admin",
  name: "Site Administrator",
  email: adminEmail,
  passwordHash: hashPassword(adminPassword),
  twoFactorEnabled: false,
  status: "ACTIVE",
  createdAt: new Date().toISOString(),
};

const clearOrder = [
  schema.contactMessages,
  schema.advertiserInquiries,
  schema.adScripts,
  schema.advertisements,
  schema.adPlacements,
  schema.pages,
  schema.liveStreams,
  schema.podcastEpisodes,
  schema.videos,
  schema.galleryItems,
  schema.galleries,
  schema.media,
  schema.payments,
  schema.memberships,
  schema.membershipPlans,
  schema.pushSubscriptions,
  schema.newsletterSubscribers,
  schema.categoryPreferences,
  schema.bookmarks,
  schema.reactions,
  schema.comments,
  schema.sponsoredContent,
  schema.editorialReviews,
  schema.articleTags,
  schema.articleAuthors,
  schema.articles,
  schema.tags,
  schema.categories,
  schema.reporterApplications,
  schema.reporterPayouts,
  schema.reporterProfiles,
  schema.users,
  schema.roles,
  schema.siteSettings,
];

const steps = [
  [schema.roles, roles],
  [schema.users, [admin]],
  [schema.categories, categories],
  [schema.membershipPlans, membershipPlans],
  [schema.pages, pages],
  [schema.adPlacements, adPlacements],
  [schema.adScripts, adScripts],
  [schema.siteSettings, [{ key: "config", value: siteConfig }]],
];

for (const folder of await readdir("uploads", { withFileTypes: true }).catch(() => [])) {
  if (folder.isDirectory()) await rm(`uploads/${folder.name}`, { recursive: true, force: true });
}

for (const table of clearOrder) {
  await db.delete(table);
}

for (const [table, rows] of steps) {
  await db.insert(table).values(rows);
  console.log(`seeded ${rows.length} rows`);
}

console.log(`done. admin login: ${adminEmail}`);
