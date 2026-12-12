import NewsCard from "@/components/common/NewsCard";

export default function CategoryLead({ leadArticle, sideArticles }) {
  return (
    <section aria-label="Top news" className="grid gap-8 lg:grid-cols-5 lg:gap-0">
      <div className="lg:col-span-3 lg:pr-6">
        <NewsCard article={leadArticle} variant="large" showCategory={false} showExcerpt />
      </div>

      {sideArticles.length > 0 && (
        <ul className="space-y-6 lg:col-span-2 lg:border-l lg:border-line lg:pl-6">
          {sideArticles.map((article) => (
            <li key={article.id} className="border-t border-line pt-6 first:border-t-0 first:pt-0 max-lg:first:border-t max-lg:first:pt-6">
              <NewsCard article={article} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
