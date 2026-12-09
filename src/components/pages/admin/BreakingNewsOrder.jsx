import { moveBreaking, removeBreaking } from "@/actions/admin/breakingNewsActions";

export default function BreakingNewsOrder({ articles }) {
  if (articles.length === 0) {
    return <p className="border-y border-line py-8 text-center text-muted">There is no breaking news right now.</p>;
  }

  return (
    <ol className="divide-y divide-line border-y border-line">
      {articles.map((article, index) => (
        <li key={article.id} className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:gap-4">
          <span className="font-serif text-2xl font-bold text-muted sm:w-8">{index + 1}</span>
          <div className="min-w-0 flex-1">
            <p className="font-serif text-base font-semibold leading-snug text-ink">{article.title}</p>
            <p className="text-xs text-muted">
              {article.category ? article.category.name : "No section"}
              {article.status !== "PUBLISHED" && " · not published yet, so it is not shown"}
            </p>
          </div>
          <div className="flex gap-2 text-sm">
            <form action={moveBreaking}>
              <input type="hidden" name="articleId" value={article.id} />
              <input type="hidden" name="direction" value="up" />
              <button
                type="submit"
                disabled={index === 0}
                aria-label={`Move "${article.title}" up`}
                className="border border-line px-3 py-1 text-ink hover:bg-surface disabled:opacity-40"
              >
                Up
              </button>
            </form>
            <form action={moveBreaking}>
              <input type="hidden" name="articleId" value={article.id} />
              <input type="hidden" name="direction" value="down" />
              <button
                type="submit"
                disabled={index === articles.length - 1}
                aria-label={`Move "${article.title}" down`}
                className="border border-line px-3 py-1 text-ink hover:bg-surface disabled:opacity-40"
              >
                Down
              </button>
            </form>
            <form action={removeBreaking}>
              <input type="hidden" name="articleId" value={article.id} />
              <button
                type="submit"
                aria-label={`Remove "${article.title}" from breaking news`}
                className="px-2 py-1 font-semibold text-brand hover:underline"
              >
                Remove
              </button>
            </form>
          </div>
        </li>
      ))}
    </ol>
  );
}
