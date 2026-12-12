import NewsCard from "@/components/common/NewsCard";

export default function CategoryLead({ leadArticle, sideArticles }) {
  return (
    <section aria-label="Top news" className="grid gap-6 lg:grid-cols-12">
      <div className={sideArticles.length > 0 ? "lg:col-span-7 lg:pr-6" : "lg:col-span-12"}>
        <NewsCard article={leadArticle} variant="large" showCategory={false} showExcerpt />
      </div>

      {sideArticles.length > 0 && (
        <ul className="divide-y divide-line lg:col-span-5 lg:border-l lg:border-line lg:pl-6">
          {sideArticles.map((article) => (
            <li key={article.id} className="py-4 first:pt-0 last:pb-0">
              <NewsCard article={article} variant="horizontal" showCategory={false} showExcerpt />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
