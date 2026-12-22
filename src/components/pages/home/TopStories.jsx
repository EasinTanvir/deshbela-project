import NewsCard from "@/components/common/NewsCard";
import SectionTitle from "@/components/common/SectionTitle";

export default function TopStories({ articles }) {
  if (articles.length === 0) return null;
  const [first, ...others] = articles;

  return (
    <section aria-label="Top stories">
      <SectionTitle title="Top stories" size="small" />
      <NewsCard article={first} showSummary />
      <ul className="mt-4 divide-y divide-line border-t border-line">
        {others.map((article) => (
          <li key={article.id} className="py-3">
            <NewsCard article={article} variant="text" />
          </li>
        ))}
      </ul>
    </section>
  );
}
