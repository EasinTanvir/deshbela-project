import { getArticleBySlug } from "@/lib/articleData";
import { formatDay } from "@/lib/formatDate";
import { getSiteConfig } from "@/lib/siteData";
import { renderStoryCard, SHARE_SIZE, SHARE_TYPE } from "@/lib/share/shareCard";

export const alt = "News story";
export const size = SHARE_SIZE;
export const contentType = SHARE_TYPE;

function bylineFor(article) {
  const names = article.authors.map((author) => author.name).join(", ");
  const day = article.publishedAt ? formatDay(article.publishedAt) : "";
  return [names, day].filter(Boolean).join("  ·  ");
}

export default async function Image({ params }) {
  const { slug } = await params;
  const [article, site] = await Promise.all([getArticleBySlug(slug), getSiteConfig()]);

  if (!article) {
    return renderStoryCard({ siteName: site.name, headline: site.seo.siteTitle, summary: site.description, image: site.seo.shareImage });
  }

  return renderStoryCard({
    siteName: site.name,
    headline: article.title,
    kicker: article.category.name.toUpperCase(),
    byline: bylineFor(article),
    summary: article.metaDescription,
    image: article.image || site.seo.shareImage,
  });
}
