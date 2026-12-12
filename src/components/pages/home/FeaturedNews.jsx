import Image from "next/image";
import Link from "next/link";
import CategoryBadge from "@/components/common/CategoryBadge";
import NewsCard from "@/components/common/NewsCard";
import { isUploadedImage } from "@/lib/imageSource";

export default function FeaturedNews({ articles }) {
  if (articles.length === 0) return null;
  const [lead, ...others] = articles;

  return (
    <section aria-label="Featured news" className="border-t border-line pt-6 lg:border-t-0 lg:pt-0">
      <article className="grid gap-4 md:grid-cols-12">
        <Link href={`/news/${lead.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-surface md:col-span-7">
          <Image
            src={lead.image}
            alt={lead.title}
            fill
            unoptimized={isUploadedImage(lead.image)}
            placeholder={isUploadedImage(lead.image) ? "empty" : "blur"}
            sizes="(min-width: 1024px) 35vw, 100vw"
            className="object-cover"
          />
        </Link>
        <div className="md:col-span-5">
          <CategoryBadge category={lead.category} />
          <h2 className="mt-1 font-serif text-xl font-bold leading-snug text-balance lg:text-2xl">
            <Link href={`/news/${lead.slug}`} className="text-ink decoration-2 underline-offset-4 hover:underline">
              {lead.title}
            </Link>
          </h2>
          <p className="mt-2 text-base leading-7 text-ink/75">{lead.metaDescription}</p>
        </div>
      </article>

      {others.length > 0 && (
        <div className="mt-5 grid gap-x-4 gap-y-6 border-t border-line pt-5 sm:grid-cols-2 md:grid-cols-3">
          {others.map((article) => (
            <NewsCard key={article.id} article={article} showCategory={false} />
          ))}
        </div>
      )}
    </section>
  );
}
