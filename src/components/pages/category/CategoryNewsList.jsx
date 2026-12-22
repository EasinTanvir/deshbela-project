import LoadMoreNews from "@/components/common/LoadMoreNews";
import SectionTitle from "@/components/common/SectionTitle";

export default function CategoryNewsList({ articles }) {
  if (articles.length === 0) return null;

  return (
    <section aria-label="More news">
      <SectionTitle title="Latest in this section" />
      <LoadMoreNews articles={articles} layout="list" pageSize={8} />
    </section>
  );
}
