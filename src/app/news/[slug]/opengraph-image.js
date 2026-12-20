import { getArticleBySlug } from "@/lib/articleData";
import { getSiteConfig } from "@/lib/siteData";
import { renderShareCard, SHARE_SIZE, SHARE_TYPE } from "@/lib/share/shareCard";

export const alt = "News story";
export const size = SHARE_SIZE;
export const contentType = SHARE_TYPE;

export default async function Image({ params }) {
  const { slug } = await params;
  const [article, site] = await Promise.all([getArticleBySlug(slug), getSiteConfig()]);

  return renderShareCard({
    siteName: site.name,
    tagline: site.tagline,
    headline: article ? article.title : site.name,
    kicker: article ? article.category.name.toUpperCase() : "",
    image: article ? article.image : site.seo.shareImage,
  });
}
