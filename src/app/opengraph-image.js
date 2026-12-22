import { getTopStories } from "@/lib/homeData";
import { getSiteConfig } from "@/lib/siteData";
import { renderFrontPageCard, SHARE_SIZE, SHARE_TYPE } from "@/lib/share/shareCard";

export const alt = "DESHBELA front page";
export const size = SHARE_SIZE;
export const contentType = SHARE_TYPE;
export const revalidate = 1800;

export default async function Image() {
  const [site, topStories] = await Promise.all([getSiteConfig(), getTopStories(3)]);

  return renderFrontPageCard({
    siteName: site.name,
    tagline: site.tagline,
    stories: topStories.map((story) => ({ headline: story.title, kicker: story.category.name.toUpperCase() })),
  });
}
