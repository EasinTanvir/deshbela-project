import { asc, isNull } from "drizzle-orm";
import { unstable_cache } from "next/cache";
import { cache } from "react";
import { db } from "@/db";
import { categories } from "@/db/schema";
import { readSiteConfig } from "@/lib/siteConfigStore";

export const SITE_CONFIG_TAG = "site-config";
export const CATEGORIES_TAG = "categories";

const readCachedSiteConfig = unstable_cache(readSiteConfig, ["site-config"], {
  tags: [SITE_CONFIG_TAG],
  revalidate: 3600,
});

const readMainCategories = unstable_cache(
  () => db.select().from(categories).where(isNull(categories.parentId)).orderBy(categories.id),
  ["main-categories"],
  { tags: [CATEGORIES_TAG], revalidate: 3600 },
);

const readAllCategories = unstable_cache(() => db.select().from(categories).orderBy(asc(categories.id)), ["all-categories"], {
  tags: [CATEGORIES_TAG],
  revalidate: 3600,
});

export const getAllCategories = cache(() => readAllCategories());

export const getSiteConfig = cache(() => readCachedSiteConfig());

export const getMainCategories = cache(() => readMainCategories());
