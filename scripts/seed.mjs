import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "../src/db/schema/index.js";

import adPlacements from "../src/data/adPlacements.js";
import advertisements from "../src/data/advertisements.js";
import advertiserInquiries from "../src/data/advertiserInquiries.js";
import articleAuthors from "../src/data/articleAuthors.js";
import articles from "../src/data/articles.js";
import articleTags from "../src/data/articleTags.js";
import backupLogs from "../src/data/backupLogs.js";
import bookmarks from "../src/data/bookmarks.js";
import categories from "../src/data/categories.js";
import categoryPreferences from "../src/data/categoryPreferences.js";
import comments from "../src/data/comments.js";
import contactMessages from "../src/data/contactMessages.js";
import editorialReviews from "../src/data/editorialReviews.js";
import galleries from "../src/data/galleries.js";
import galleryItems from "../src/data/galleryItems.js";
import liveStreams from "../src/data/liveStreams.js";
import media from "../src/data/media.js";
import membershipPlans from "../src/data/membershipPlans.js";
import memberships from "../src/data/memberships.js";
import newsletterSubscribers from "../src/data/newsletterSubscribers.js";
import pages from "../src/data/pages.js";
import payments from "../src/data/payments.js";
import podcastEpisodes from "../src/data/podcastEpisodes.js";
import pushSubscriptions from "../src/data/pushSubscriptions.js";
import reactions from "../src/data/reactions.js";
import reporterProfiles from "../src/data/reporterProfiles.js";
import roles from "../src/data/roles.js";
import siteConfig from "../src/data/siteConfig.js";
import sponsoredContent from "../src/data/sponsoredContent.js";
import tags from "../src/data/tags.js";
import users from "../src/data/users.js";
import videos from "../src/data/videos.js";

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
