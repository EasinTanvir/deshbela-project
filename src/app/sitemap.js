import { getSitemapEntries } from "@/lib/sitemapData";

export default async function sitemap() {
  return getSitemapEntries();
}
