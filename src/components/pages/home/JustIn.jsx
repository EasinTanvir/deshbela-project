import Link from "next/link";
import SectionTitle from "@/components/common/SectionTitle";

export default function JustIn({ articles }) {
  if (articles.length === 0) return null;

  return (
    <section aria-label="Just in">
      <SectionTitle title="Just in" size="small" />
      <ol className="divide-y divide-line">
        {articles.map((article) => (
          <li key={article.id} className="py-2.5 first:pt-0">
            <Link
              href={`/news/${article.slug}`}
              className="font-serif text-[15px] font-semibold leading-snug text-ink decoration-1 underline-offset-2 hover:underline"
            >
              {article.title}
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
