import Link from "next/link";
import { formatTaka } from "@/lib/earnings";

export default function EarningArticles({ articles }) {
  if (articles.length === 0) {
    return <p className="border-y border-line py-6 text-center text-sm text-muted">No story has been published yet.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[28rem] border-y border-line text-left text-sm">
        <thead>
          <tr className="border-b border-ink text-xs uppercase tracking-wide text-muted">
            <th scope="col" className="py-2 pr-3 font-semibold">Story</th>
            <th scope="col" className="py-2 pr-3 text-right font-semibold">Views</th>
            <th scope="col" className="py-2 text-right font-semibold">Earned</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {articles.map((article) => (
            <tr key={article.id}>
              <td className="py-2.5 pr-3">
                <Link href={`/news/${article.slug}`} className="font-serif font-semibold text-ink hover:underline">
                  {article.title}
                </Link>
                <p className="text-xs text-muted">{article.categoryName}</p>
              </td>
              <td className="py-2.5 pr-3 text-right tabular-nums text-ink">{article.views.toLocaleString("en-US")}</td>
              <td className="py-2.5 text-right font-semibold tabular-nums text-ink">{formatTaka(article.earned)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
