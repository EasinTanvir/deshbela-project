import NewsCard from "@/components/common/NewsCard";

export default function CategoryLead({ leadArticle, sideArticles }) {
  return (
    <section aria-label="Top news" className="grid gap-8 md:grid-cols-5 md:gap-0">
      <div className="md:col-span-3 md:pr-6">
        <NewsCard article={leadArticle} variant="large" showCategory={false} showExcerpt />
      </div>

      {sideArticles.length > 0 && (
        <ul className="space-y-6 md:col-span-2 md:border-l md:border-line md:pl-6">
          {sideArticles.map((article) => (
            <li key={article.id} className="border-t border-line pt-6 first:border-t-0 first:pt-0 max-md:first:border-t max-md:first:pt-6">
              <NewsCard article={article} compact />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
