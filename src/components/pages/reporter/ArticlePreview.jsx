import Link from "next/link";
import ArticleText from "@/components/common/ArticleText";
import formatDate from "@/lib/formatDate";

function statusNote(article) {
  if (article.status === "IN_REVIEW") {
    return "This article is with the editor. You can change it again if the editor sends it back.";
  }
  if (article.status === "SCHEDULED") {
    return `The editor has approved this article. It will be published on ${formatDate(article.scheduledAt)}.`;
  }
  return `Published on ${formatDate(article.publishedAt)}. Read ${article.viewCount.toLocaleString("en-US")} times so far.`;
}

export default function ArticlePreview({ article }) {
  return (
    <div className="max-w-3xl">
      <p className="border border-line bg-surface px-3 py-2 text-sm text-ink">
        {statusNote(article)}{" "}
        {article.status === "PUBLISHED" && (
          <Link href={`/news/${article.slug}`} className="font-semibold text-brand hover:underline">
            View it on the site
          </Link>
        )}
      </p>

      <div className="mt-6">
        <ArticleText article={article} />
      </div>
    </div>
  );
}
