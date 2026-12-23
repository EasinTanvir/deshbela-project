import NewsCard from "@/components/common/NewsCard";
import SectionTitle from "@/components/common/SectionTitle";

export default function CategorySection({ category, articles }) {
  if (articles.length === 0) return null;
  const [lead, ...others] = articles;
  const photoCards = others.slice(0, 2);
  const textCards = others.slice(2, 6);

  return (
    <section aria-label={`${category.name} news`}>
      <SectionTitle title={category.name} href={`/category/${category.slug}`} />

      {others.length === 0 ? (
        <div className="max-w-3xl">
          <NewsCard article={lead} variant="horizontal" showCategory={false} showSummary />
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-12 md:gap-0">
          <div className="md:col-span-5 md:pr-6">
            <NewsCard article={lead} variant="large" showCategory={false} />
          </div>

          <div className="space-y-6 md:col-span-7 md:border-l md:border-line md:pl-6">
            <div className="grid gap-6 sm:grid-cols-2">
              {photoCards.map((article) => (
                <NewsCard key={article.id} article={article} showCategory={false} compact />
              ))}
            </div>

            {textCards.length > 0 && (
              <ul className="grid gap-x-6 border-t border-line sm:grid-cols-2">
                {textCards.map((article) => (
                  <li key={article.id} className="border-b border-line py-3">
                    <NewsCard article={article} variant="text" showCategory={false} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
