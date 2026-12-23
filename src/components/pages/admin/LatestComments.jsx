import Link from "next/link";
import formatDate from "@/lib/formatDate";

export default function LatestComments({ comments }) {
  if (comments.length === 0) return <p className="text-sm text-muted">No comments yet.</p>;

  return (
    <ul className="divide-y divide-line">
      {comments.map((comment) => (
        <li key={comment.id} className="py-3 first:pt-0 last:pb-0">
          <p className="text-sm leading-relaxed text-ink">&ldquo;{comment.body}&rdquo;</p>
          <p className="mt-1 text-xs text-muted">
            {comment.readerName} on{" "}
            {comment.articleSlug ? (
              <Link href={`/news/${comment.articleSlug}`} className="hover:underline">
                {comment.articleTitle}
              </Link>
            ) : (
              comment.articleTitle
            )}{" "}
            · <time dateTime={comment.createdAt}>{formatDate(comment.createdAt)}</time>
            {comment.status === "PENDING" && <span className="ml-1 font-semibold text-brand">· waiting for approval</span>}
            {comment.status === "HIDDEN" && <span className="ml-1 font-semibold text-muted">· hidden</span>}
          </p>
        </li>
      ))}
    </ul>
  );
}
