import LoadMoreNews from "@/components/common/LoadMoreNews";
import SectionTitle from "@/components/common/SectionTitle";

export default function RelatedNews({ articles }) {
  if (articles.length === 0) return null;

  return (
    <section aria-label="Related news">
      <SectionTitle title="Related News" />
      <LoadMoreNews articles={articles} showCategory />
    </section>
  );
}
