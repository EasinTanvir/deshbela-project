import Link from "next/link";
import CategoryBadge from "@/components/common/CategoryBadge";
import SectionTitle from "@/components/common/SectionTitle";

export default function PopularNews({ articles }) {
  if (articles.length === 0) return null;

  return (
    <section aria-label="Most read">
      <SectionTitle title="Most Read" />
      <ol className="grid gap-y-5 sm:grid-cols-2 lg:grid-cols-5">
        {articles.map((article, index) => (
          <li
            key={article.id}
            className="flex gap-3 border-line sm:pr-5 lg:border-l lg:px-5 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
          >
            <span className="font-serif text-4xl font-bold leading-none text-home-trending-num">{index + 1}</span>
            <div className="min-w-0">
              <CategoryBadge category={article.category} />
              <Link
                href={`/news/${article.slug}`}
                className="mt-0.5 block font-serif text-base font-semibold leading-snug text-ink decoration-1 underline-offset-2 hover:underline"
              >
                {article.title}
              </Link>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
