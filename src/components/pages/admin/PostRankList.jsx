import Link from "next/link";

export default function PostRankList({ posts, valueOf, detailOf, ranked = true, emptyText = "No published posts yet." }) {
  if (posts.length === 0) return <p className="text-sm text-muted">{emptyText}</p>;

  return (
    <ol className="divide-y divide-line border-y border-line">
      {posts.map((post, index) => (
        <li key={post.id} className="flex items-start gap-3 py-3">
          {ranked && <span className="w-5 shrink-0 font-serif text-lg font-bold text-muted">{index + 1}</span>}
          <div className="min-w-0 flex-1">
            <Link
              href={`/admin/articles/${post.id}`}
              className="font-serif text-base font-semibold leading-snug text-ink hover:underline"
            >
              {post.title}
            </Link>
            {detailOf && <p className="mt-0.5 text-xs text-muted">{detailOf(post)}</p>}
          </div>
          <span className="shrink-0 text-sm font-semibold tabular-nums text-ink">{valueOf(post)}</span>
        </li>
      ))}
    </ol>
  );
}
