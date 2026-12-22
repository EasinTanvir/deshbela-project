import Link from "next/link";

export default function PostRankList({ posts, valueOf, detailOf, ranked = true, emptyText = "No published posts yet." }) {
  if (posts.length === 0) return <p className="text-sm text-muted">{emptyText}</p>;

  return (
    <ol className="divide-y divide-line">
      {posts.map((post, index) => (
        <li key={post.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
          {ranked && (
            <span
              className={`w-6 shrink-0 pt-px font-[family-name:var(--font-playfair)] text-lg font-bold leading-none tabular-nums ${
                index === 0 ? "text-ink" : "text-muted/70"
              }`}
            >
              {index + 1}
            </span>
          )}
          <div className="min-w-0 flex-1">
            <Link href={`/admin/articles/${post.id}`} className="line-clamp-2 text-sm font-medium leading-snug text-ink hover:text-primary">
              {post.title}
            </Link>
            <p className="mt-1 text-xs text-muted">
              <span className="font-semibold tabular-nums text-ink">{valueOf(post)}</span>
              {detailOf && <span> · {detailOf(post)}</span>}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
