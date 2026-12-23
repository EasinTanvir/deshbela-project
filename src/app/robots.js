import { getSiteUrl } from "@/lib/siteUrl";

export default async function robots() {
  const siteUrl = await getSiteUrl();

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/reporter", "/account", "/api/", "/login", "/register"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
