import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "../src/db/schema/index.js";

import adPlacements from "./seed-data/adPlacements.js";
import advertisements from "./seed-data/advertisements.js";
import advertiserInquiries from "./seed-data/advertiserInquiries.js";
import articleAuthors from "./seed-data/articleAuthors.js";
import articles from "./seed-data/articles.js";
import articleTags from "./seed-data/articleTags.js";
import backupLogs from "./seed-data/backupLogs.js";
import bookmarks from "./seed-data/bookmarks.js";
import categories from "./seed-data/categories.js";
import categoryPreferences from "./seed-data/categoryPreferences.js";
import comments from "./seed-data/comments.js";
import contactMessages from "./seed-data/contactMessages.js";
import editorialReviews from "./seed-data/editorialReviews.js";
import galleries from "./seed-data/galleries.js";
import galleryItems from "./seed-data/galleryItems.js";
import liveStreams from "./seed-data/liveStreams.js";
import media from "./seed-data/media.js";
import membershipPlans from "./seed-data/membershipPlans.js";
import memberships from "./seed-data/memberships.js";
import newsletterSubscribers from "./seed-data/newsletterSubscribers.js";
import pages from "./seed-data/pages.js";
import payments from "./seed-data/payments.js";
import podcastEpisodes from "./seed-data/podcastEpisodes.js";
import pushSubscriptions from "./seed-data/pushSubscriptions.js";
import reactions from "./seed-data/reactions.js";
import reporterProfiles from "./seed-data/reporterProfiles.js";
import roles from "./seed-data/roles.js";
import siteConfig from "./seed-data/siteConfig.js";
import sponsoredContent from "./seed-data/sponsoredContent.js";
import tags from "./seed-data/tags.js";
import users from "./seed-data/users.js";
import videos from "./seed-data/videos.js";

const db = drizzle(neon(process.env.DATABASE_URL), { schema });

const steps = [
  [schema.roles, roles],
  [schema.users, users],
  [schema.reporterProfiles, reporterProfiles],
  [schema.categories, categories],
  [schema.tags, tags],
  [
    schema.articles,
    articles.map((article) => ({
      ...article,
      createdAt: article.createdAt || article.publishedAt,
      updatedAt: article.updatedAt || article.publishedAt,
    })),
  ],
  [schema.articleAuthors, articleAuthors],
  [schema.articleTags, articleTags],
  [schema.editorialReviews, editorialReviews],
  [schema.sponsoredContent, sponsoredContent],
  [schema.comments, comments],
  [schema.reactions, reactions],
  [schema.bookmarks, bookmarks],
  [schema.categoryPreferences, categoryPreferences],
  [schema.newsletterSubscribers, newsletterSubscribers],
  [schema.pushSubscriptions, pushSubscriptions],
  [schema.membershipPlans, membershipPlans],
  [schema.memberships, memberships],
  [schema.payments, payments],
  [schema.media, media],
  [schema.galleries, galleries],
  [schema.galleryItems, galleryItems],
  [schema.videos, videos],
  [schema.podcastEpisodes, podcastEpisodes],
  [schema.liveStreams, liveStreams],
  [schema.pages, pages],
  [schema.adPlacements, adPlacements],
  [schema.advertisements, advertisements],
  [schema.advertiserInquiries, advertiserInquiries],
  [schema.contactMessages, contactMessages],
  [schema.backupLogs, backupLogs],
  [schema.siteSettings, [{ key: "config", value: siteConfig }]],
];

for (const [table] of [...steps].reverse()) {
  await db.delete(table);
}

for (const [table, rows] of steps) {
  for (let start = 0; start < rows.length; start += 20) {
    await db.insert(table).values(rows.slice(start, start + 20));
  }
  console.log(`seeded ${rows.length} rows`);
}

console.log("done");
