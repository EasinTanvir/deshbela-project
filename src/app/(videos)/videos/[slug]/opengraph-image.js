import { formatDay } from "@/lib/formatDate";
import { getSiteConfig } from "@/lib/siteData";
import { getVideoBySlug } from "@/lib/videoData";
import { renderStoryCard, SHARE_SIZE, SHARE_TYPE } from "@/lib/share/shareCard";

export const alt = "Video";
export const size = SHARE_SIZE;
export const contentType = SHARE_TYPE;

export default async function Image({ params }) {
  const { slug } = await params;
  const [video, site] = await Promise.all([getVideoBySlug(slug), getSiteConfig()]);

  if (!video) {
    return renderStoryCard({ siteName: site.name, headline: site.seo.siteTitle, summary: site.description });
  }

  return renderStoryCard({
    siteName: site.name,
    headline: video.title,
    kicker: "VIDEO",
    byline: [video.duration, video.publishedAt ? formatDay(video.publishedAt) : ""].filter(Boolean).join("  ·  "),
    image: video.thumbnail,
  });
}
