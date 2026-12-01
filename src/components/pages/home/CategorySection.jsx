import NewsCard from "@/components/common/NewsCard";
import OverlayNewsCard from "@/components/common/OverlayNewsCard";
import SectionTitle from "@/components/common/SectionTitle";

export default function CategorySection({ category, articles, layout = "grid" }) {
  if (articles.length === 0) return null;
  const [lead, ...others] = articles;

  return (
    <section aria-label={`${category.name} news`}>
      <SectionTitle title={category.name} href={`/category/${category.slug}`} />

      {layout === "photo" ? (
        <div className="grid gap-4 lg:grid-cols-12">
          <div className={others.length > 0 ? "lg:col-span-6" : "lg:col-span-12"}>
            <OverlayNewsCard article={lead} size="large" />
          </div>
          {others.length > 0 && (
            <ul className="grid grid-cols-2 gap-4 lg:col-span-6">
              {others.slice(0, 4).map((article) => (
                <li key={article.id}>
                  <OverlayNewsCard article={article} />
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className={others.length > 0 ? "lg:col-span-5" : "lg:col-span-12"}>
            <NewsCard article={lead} variant="large" showCategory={false} />
          </div>
          {others.length > 0 && (
            <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-3 lg:border-l lg:border-line lg:pl-6">
              {others.slice(0, 6).map((article) => (
                <NewsCard key={article.id} article={article} showCategory={false} />
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
