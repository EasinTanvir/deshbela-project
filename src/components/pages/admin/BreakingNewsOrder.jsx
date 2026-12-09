import { moveBreaking, removeBreaking } from "@/actions/admin/breakingNewsActions";
import ActionButton from "@/components/common/ActionButton";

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
            <ActionButton
              action={moveBreaking}
              fields={{ articleId: article.id, direction: "up" }}
              className="border border-line px-3 py-1 text-ink hover:bg-surface disabled:opacity-40"
              label={`Move "${article.title}" up`}
              disabled={index === 0}
            >
              Up
            </ActionButton>
            <ActionButton
              action={moveBreaking}
              fields={{ articleId: article.id, direction: "down" }}
              className="border border-line px-3 py-1 text-ink hover:bg-surface disabled:opacity-40"
              label={`Move "${article.title}" down`}
              disabled={index === articles.length - 1}
            >
              Down
            </ActionButton>
            <ActionButton
              action={removeBreaking}
              fields={{ articleId: article.id }}
              className="px-2 py-1 font-semibold text-brand hover:underline"
              label={`Remove "${article.title}" from breaking news`}
            >
              Remove
            </ActionButton>
          </div>
        </li>
      ))}
    </ol>
  );
}
