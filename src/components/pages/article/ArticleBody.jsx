import ArticleText from "@/components/pages/article/ArticleText";

export default function ArticleBody({ paragraphs }) {
  return (
    <div className="mt-6">
      <ArticleText paragraphs={paragraphs} />
    </div>
  );
}
