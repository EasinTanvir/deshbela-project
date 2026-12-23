import NewsCard from "@/components/common/NewsCard";
import SectionTitle from "@/components/common/SectionTitle";

export default function RelatedNews({ articles, categoryName }) {
  if (articles.length === 0) return null;

  return (
    <section aria-label="Related news">
      <SectionTitle title={`More in ${categoryName}`} />
      <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <li key={article.id} className="border-t border-line pt-4">
            <NewsCard article={article} showExcerpt showCategory={false} compact />
          </li>
        ))}
      </ul>
    </section>
  );
}
