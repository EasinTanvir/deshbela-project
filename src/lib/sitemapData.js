import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { articles } from "@/db/schema";
import { getAuthorSlugs } from "@/lib/authorData";
import { getCategorySlugs } from "@/lib/categoryData";
import { getGallerySlugs } from "@/lib/galleryData";
import { getSiteUrl } from "@/lib/siteUrl";
import { getTagSlugs } from "@/lib/tagData";
import { getVideoSlugs } from "@/lib/videoData";

const FIXED_PAGES = [
  "/",
  "/videos",
  "/gallery",
  "/live",
  "/podcasts",
  "/membership",
  "/become-a-reporter",
  "/about",
  "/contact",
  "/advertise",
  "/career",
  "/editorial-policy",
  "/privacy-policy",
  "/terms",
  "/bangla-converter",
];

export async function getSitemapEntries() {
  const siteUrl = await getSiteUrl();
  const [stories, categories, tags, authors, videos, galleries] = await Promise.all([
    db
      .select({ slug: articles.slug, updatedAt: articles.updatedAt })
      .from(articles)
      .where(eq(articles.status, "PUBLISHED"))
      .orderBy(desc(articles.publishedAt)),
    getCategorySlugs(),
    getTagSlugs(),
    getAuthorSlugs(),
    getVideoSlugs(),
    getGallerySlugs(),
  ]);

  return [
    ...FIXED_PAGES.map((path) => ({ url: `${siteUrl}${path === "/" ? "" : path}` })),
    ...stories.map((story) => ({ url: `${siteUrl}/news/${story.slug}`, lastModified: story.updatedAt })),
    ...categories.map((category) => ({ url: `${siteUrl}/category/${category.slug}` })),
    ...tags.map((tag) => ({ url: `${siteUrl}/tag/${tag.slug}` })),
    ...authors.map((author) => ({ url: `${siteUrl}/author/${author.slug}` })),
    ...videos.map((slug) => ({ url: `${siteUrl}/videos/${slug}` })),
    ...galleries.map((slug) => ({ url: `${siteUrl}/gallery/${slug}` })),
  ];
}
