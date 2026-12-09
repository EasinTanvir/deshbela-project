import { addBreaking } from "@/actions/admin/breakingNewsActions";

export default function AddBreakingForm({ candidates }) {
  if (candidates.length === 0) {
    return <p className="text-sm text-muted">Every published article is already in breaking news.</p>;
  }

  return (
    <form action={addBreaking} className="flex flex-col gap-3 sm:flex-row sm:items-end">
      <div className="min-w-0 flex-1">
        <label htmlFor="breaking-article" className="mb-1 block text-sm font-semibold text-ink">
          Published article
        </label>
        <select
          id="breaking-article"
          name="articleId"
          className="w-full border border-line bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-ink"
        >
          {candidates.map((article) => (
            <option key={article.id} value={article.id}>
              {article.title}
            </option>
          ))}
        </select>
      </div>
      <button type="submit" className="bg-brand px-5 py-2 text-sm font-semibold text-paper hover:bg-brand-dark">
        Add to the end
      </button>
    </form>
  );
}
