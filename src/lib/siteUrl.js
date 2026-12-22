import { headers } from "next/headers";
import { getSiteConfig } from "@/lib/siteData";

function withProtocol(host) {
  return host.startsWith("http") ? host : `https://${host}`;
}

function isLocal(url) {
  return /localhost|127\.0\.0\.1/.test(url);
}

export async function getSiteUrl() {
  const fromEnv = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (fromEnv) return withProtocol(fromEnv).replace(/\/$/, "");

  const site = await getSiteConfig();
  if (site.siteUrl && !isLocal(site.siteUrl)) return site.siteUrl.replace(/\/$/, "");

  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") || requestHeaders.get("host");
  if (!host) return site.siteUrl;

  const protocol = requestHeaders.get("x-forwarded-proto") || (isLocal(host) ? "http" : "https");
  return `${protocol}://${host}`;
}
