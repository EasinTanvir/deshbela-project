import Image from "next/image";
import Link from "next/link";
import CategoryBadge from "@/components/common/CategoryBadge";
import NewsCard from "@/components/common/NewsCard";
import PublishedDate from "@/components/common/PublishedDate";

export default function LeadNews({ article, related = [] }) {
  if (!article) return null;
  const href = `/news/${article.slug}`;

  return (
    <article aria-label="Lead story">
      <Link href={href} className="relative block aspect-[16/10] overflow-hidden bg-surface">
        <Image src={article.image} alt={article.title} fill preload sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </Link>
      {article.imageAlt && <p className="mt-1.5 font-body text-xs italic text-muted">{article.imageAlt}</p>}

      <div className="mt-4 text-center">
        <CategoryBadge category={article.category} />
        <h2 className="mt-2 font-serif text-[1.9rem] font-bold leading-[1.15] tracking-tight text-balance lg:text-[2.5rem]">
          <Link href={href} className="text-ink decoration-2 underline-offset-4 hover:underline">
            {article.title}
          </Link>
        </h2>
        <p className="mx-auto mt-3 max-w-xl font-body text-lg leading-relaxed text-ink/75">{article.metaDescription}</p>
        <div className="mt-2">
          <PublishedDate date={article.publishedAt} />
        </div>
      </div>

      {related.length > 0 && (
        <ul className="mt-6 grid gap-6 border-t border-line pt-5 sm:grid-cols-2 sm:gap-0">
          {related.map((item) => (
            <li key={item.id} className="border-line sm:px-4 sm:first:pl-0 sm:last:border-l sm:last:pr-0">
              <NewsCard article={item} variant="horizontal" />
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
