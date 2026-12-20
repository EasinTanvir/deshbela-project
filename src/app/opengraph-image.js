import { getSiteConfig } from "@/lib/siteData";
import { renderShareCard, SHARE_SIZE, SHARE_TYPE } from "@/lib/share/shareCard";

export const alt = "DESHBELA";
export const size = SHARE_SIZE;
export const contentType = SHARE_TYPE;

export default async function Image() {
  const site = await getSiteConfig();
  return renderShareCard({
    siteName: site.name,
    tagline: site.tagline,
    headline: site.name,
    image: site.seo.shareImage,
  });
}
