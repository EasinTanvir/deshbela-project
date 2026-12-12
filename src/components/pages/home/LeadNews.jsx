import Image from "next/image";
import Link from "next/link";
import CategoryBadge from "@/components/common/CategoryBadge";
import NewsCard from "@/components/common/NewsCard";
import PublishedDate from "@/components/common/PublishedDate";
import { isUploadedImage } from "@/lib/imageSource";

export default function LeadNews({ articles }) {
  if (articles.length === 0) return null;
  const [lead, ...others] = articles;

  return (
    <section aria-label="Top stories">
      <article className="grid gap-4 md:grid-cols-12 md:gap-6">
        <div className="md:order-2 md:col-span-7">
          <Link href={`/news/${lead.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-surface">
            <Image
              src={lead.image}
              alt={lead.title}
              fill
              priority
              unoptimized={isUploadedImage(lead.image)}
              placeholder={isUploadedImage(lead.image) ? "empty" : "blur"}
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </Link>
          <p className="mt-1 text-xs text-muted">{lead.imageAlt}</p>
        </div>
        <div className="md:order-1 md:col-span-5 md:pr-2">
          <CategoryBadge category={lead.category} />
          <h2 className="mt-1 font-serif text-2xl font-bold leading-snug text-balance lg:text-[1.75rem]">
            <Link href={`/news/${lead.slug}`} className="text-ink decoration-2 underline-offset-4 hover:underline">
              {lead.title}
            </Link>
          </h2>
          <p className="mt-3 text-base leading-7 text-ink/75">{lead.metaDescription}</p>
          <div className="mt-2">
            <PublishedDate date={lead.publishedAt} />
          </div>
        </div>
      </article>

      {others.length > 0 && (
        <div className="mt-6 grid gap-4 border-t border-line pt-5 md:grid-cols-3 md:gap-0 md:divide-x md:divide-line">
          {others.map((article) => (
            <div key={article.id} className="md:px-4 md:first:pl-0 md:last:pr-0">
              <NewsCard article={article} variant="horizontal" showCategory={false} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
