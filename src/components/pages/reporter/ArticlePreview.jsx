import Link from "next/link";
import ArticleText from "@/components/common/ArticleText";
import { earningFor, formatTaka, isPaidReporter } from "@/lib/earnings";
import formatDate from "@/lib/formatDate";

function statusNote(article) {
  if (article.status === "IN_REVIEW") {
    return "This article is with the editor. You can change it again if the editor sends it back.";
  }
  if (article.status === "SCHEDULED") {
    return `The editor has approved this article. It will be published on ${formatDate(article.scheduledAt)}.`;
  }
  return `Published on ${formatDate(article.publishedAt)}.`;
}

export default function ArticlePreview({ article, payRate }) {
  return (
    <div className="max-w-3xl">
      <p className="border border-line bg-surface px-3 py-2 text-sm text-ink">
        {statusNote(article)}{" "}
        {article.status === "PUBLISHED" && (
          <Link href={`/news/${article.slug}`} className="font-semibold text-primary hover:underline">
            View it on the site
          </Link>
        )}
      </p>

      {article.status === "PUBLISHED" && (
        <dl className="mt-4 grid grid-cols-2 border-l border-t border-line">
          <div className="border-b border-r border-line px-4 py-3">
            <dt className="text-sm text-muted">Total views</dt>
            <dd className="font-serif text-2xl font-bold text-ink">{article.viewCount.toLocaleString("en-US")}</dd>
          </div>
          <div className="border-b border-r border-line px-4 py-3">
            <dt className="text-sm text-muted">Earned from this article</dt>
            <dd className="font-serif text-2xl font-bold text-ink">
              {formatTaka(earningFor(article.viewCount, payRate.payAmount, payRate.payViews))}
            </dd>
            {!isPaidReporter(payRate) && <dd className="text-xs text-muted">You are a Regular Reporter, so this story does not earn money yet.</dd>}
          </div>
        </dl>
      )}

      <div className="mt-6">
        <ArticleText article={article} />
      </div>
    </div>
  );
}
