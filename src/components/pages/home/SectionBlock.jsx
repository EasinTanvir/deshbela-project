import NewsCard from "@/components/common/NewsCard";
import SectionTitle from "@/components/common/SectionTitle";

export default function SectionBlock({ category, articles }) {
  if (articles.length === 0) return null;
  const [lead, ...others] = articles;

  return (
    <section aria-label={`${category.name} news`}>
      <SectionTitle title={category.name} href={`/category/${category.slug}`} />
      <NewsCard article={lead} showCategory={false} showSummary />
      {others.length > 0 && (
        <ul className="mt-4 divide-y divide-line border-t border-line">
          {others.slice(0, 3).map((article) => (
            <li key={article.id} className="py-3">
              <NewsCard article={article} variant="text" showCategory={false} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
