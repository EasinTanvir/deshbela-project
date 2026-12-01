import OverlayNewsCard from "@/components/common/OverlayNewsCard";

export default function CategoryLead({ leadArticle, sideArticles }) {
  return (
    <section aria-label="Top news" className="grid gap-4 border border-line bg-surface p-3 lg:grid-cols-12">
      <div className={sideArticles.length > 0 ? "lg:col-span-7" : "lg:col-span-12"}>
        <OverlayNewsCard article={leadArticle} size="large" />
      </div>

      {sideArticles.length > 0 && (
        <ul className="grid grid-cols-2 gap-4 lg:col-span-5">
          {sideArticles.map((article) => (
            <li key={article.id}>
              <OverlayNewsCard article={article} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
