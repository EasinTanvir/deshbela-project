import Image from "next/image";
import Link from "next/link";
import CategoryBadge from "@/components/common/CategoryBadge";
import NewsCard from "@/components/common/NewsCard";
import PublishedDate from "@/components/common/PublishedDate";
import SectionTitle from "@/components/common/SectionTitle";

export default function FeaturedNews({ articles }) {
  if (articles.length === 0) return null;
  const [lead, ...others] = articles;

  return (
    <section aria-label="Editor's picks">
      <SectionTitle title="Editor's Picks" />
      <article className="grid gap-4 md:grid-cols-12 md:gap-6">
        <Link href={`/news/${lead.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-surface md:col-span-7">
          <Image src={lead.image} alt={lead.title} fill sizes="(min-width: 1024px) 35vw, 100vw" className="object-cover" />
        </Link>
        <div className="md:col-span-5">
          <CategoryBadge category={lead.category} />
          <h3 className="mt-1 font-serif text-2xl font-bold leading-snug text-balance">
            <Link href={`/news/${lead.slug}`} className="text-ink decoration-2 underline-offset-4 hover:underline">
              {lead.title}
            </Link>
          </h3>
          <p className="mt-2 line-clamp-5 font-body text-[17px] leading-7 text-ink/75">{lead.metaDescription}</p>
          <div className="mt-2">
            <PublishedDate date={lead.publishedAt} />
          </div>
        </div>
      </article>

      {others.length > 0 && (
        <ul className="mt-6 grid gap-y-6 border-t border-line pt-5 sm:grid-cols-2 sm:gap-x-6 md:grid-cols-3 md:gap-x-0">
          {others.map((article) => (
            <li
              key={article.id}
              className="border-line md:border-l md:px-4 md:[&:nth-child(3n+1)]:border-l-0 md:[&:nth-child(3n+1)]:pl-0 md:[&:nth-child(3n)]:pr-0"
            >
              <NewsCard article={article} showCategory={false} compact />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
