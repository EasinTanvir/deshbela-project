import NewsCard from "@/components/common/NewsCard";
import SectionTitle from "@/components/common/SectionTitle";

export default function OtherSections({ articles }) {
  if (articles.length === 0) return null;

  return (
    <section aria-label="More from other sections" className="mb-10">
      <SectionTitle title="More from other sections" />
      <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {articles.map((article) => (
          <li key={article.id}>
            <NewsCard article={article} showSummary />
          </li>
        ))}
      </ul>
    </section>
  );
}
