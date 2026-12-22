import { formatDay } from "@/lib/formatDate";
import { getGalleryBySlug } from "@/lib/galleryData";
import { getSiteConfig } from "@/lib/siteData";
import { renderStoryCard, SHARE_SIZE, SHARE_TYPE } from "@/lib/share/shareCard";

export const alt = "Photo gallery";
export const size = SHARE_SIZE;
export const contentType = SHARE_TYPE;

export default async function Image({ params }) {
  const { slug } = await params;
  const [gallery, site] = await Promise.all([getGalleryBySlug(slug), getSiteConfig()]);

  if (!gallery) {
    return renderStoryCard({ siteName: site.name, headline: site.seo.siteTitle, summary: site.description });
  }

  return renderStoryCard({
    siteName: site.name,
    headline: gallery.title,
    kicker: "PHOTOS",
    byline: [`${gallery.photos.length} photos`, gallery.createdAt ? formatDay(gallery.createdAt) : ""].filter(Boolean).join("  ·  "),
    image: gallery.cover ? gallery.cover.file : null,
  });
}
