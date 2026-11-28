import Link from "next/link";
import { requireEditor } from "@/lib/currentUser";
import { formatDay } from "@/lib/formatDate";
import { getReviewQueue } from "@/lib/reviewData";

const notices = {
  now: "The article has been approved and published.",
  schedule: "The article has been approved and scheduled.",
  rejected: "The article has been sent back to the reporter with your feedback.",
};

export default async function ReviewQueueList({ searchParams }) {
  await requireEditor();
  const params = await searchParams;
  const notice = notices[params.done];
  const queue = await getReviewQueue();

  return (
    <div className="space-y-6">
      {notice && (
        <p role="status" className="border border-line bg-surface px-3 py-2 text-sm text-ink">
          {notice}
        </p>
      )}

      <p className="text-sm text-muted">
        {queue.length === 1 ? "1 article is" : `${queue.length} articles are`} waiting. The one that has waited
        longest is first.
      </p>

      {queue.length === 0 ? (
        <p className="border-y border-line py-10 text-center text-muted">Nothing is waiting for review.</p>
      ) : (
        <ul className="divide-y divide-line border-y border-line">
          {queue.map((article) => (
            <li key={article.id} className="grid gap-2 py-4 sm:grid-cols-12 sm:items-center sm:gap-4">
              <div className="min-w-0 sm:col-span-9">
                <p className="text-xs font-semibold uppercase tracking-wide text-brand">
                  {article.category ? article.category.name : "No section"}
                </p>
                <p className="font-serif text-lg font-semibold leading-snug text-ink">{article.title}</p>
                <p className="text-xs text-muted">
                  By {article.authorNames.join(", ")} · sent on{" "}
                  <time dateTime={article.updatedAt}>{formatDay(article.updatedAt)}</time>
                </p>
              </div>
              <div className="sm:col-span-3 sm:text-right">
                <Link
                  href={`/admin/reviews/${article.id}`}
                  className="inline-block border border-ink px-4 py-2 text-sm font-semibold text-ink hover:bg-surface"
                >
                  Review
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
