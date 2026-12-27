import Link from "next/link";
import ApprovedBy from "@/components/common/ApprovedBy";
import StatusLabel from "@/components/common/StatusLabel";
import SubscriberBadge from "@/components/subscription/SubscriberBadge";
import { formatDay } from "@/lib/formatDate";

export default function StaffArticleTable({ articles }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {articles.map((article) => (
        <li key={article.id} className="grid gap-1 py-3 sm:grid-cols-12 sm:items-center sm:gap-4">
          <div className="min-w-0 sm:col-span-7">
            <Link
              href={`/admin/articles/${article.id}`}
              className="font-serif text-base font-semibold leading-snug text-ink hover:underline"
            >
              {article.title}
            </Link>
            <p className="text-xs text-muted">
              {article.category ? article.category.name : "No section"}
              {article.authors.length > 0 && ` · ${article.authors.map((author) => author.name).join(", ")}`}
            </p>
            <ApprovedBy approver={article.approvedBy} className="block text-xs" />
          </div>
          <div className="flex flex-wrap gap-1 sm:col-span-2">
            <StatusLabel status={article.status} />
            {article.authors.some((author) => author.isMonetized) && (
              <span className="rounded-full border border-line px-2.5 py-0.5 text-xs font-semibold text-ink">Monetized Reporter</span>
            )}
            {article.authors.some((author) => author.isSubscriber) && <SubscriberBadge />}
            {article.isBreaking && article.status === "PUBLISHED" && (
              <span className="text-xs font-semibold uppercase tracking-wide text-brand">Breaking</span>
            )}
          </div>
          <p className="text-xs text-muted sm:col-span-3 sm:text-right">
            {article.status === "PUBLISHED" ? `${article.viewCount.toLocaleString("en-US")} views · ` : "Updated "}
            <time dateTime={article.lastChangedAt}>{formatDay(article.lastChangedAt)}</time>
          </p>
        </li>
      ))}
    </ul>
  );
}
