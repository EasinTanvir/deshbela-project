import Link from "next/link";

const selectClass = "w-full border border-line bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-ink";

export default function ArticleFilters({ options, status, categoryId, authorId }) {
  const hasFilter = categoryId || authorId;

  return (
    <form method="get" action="/admin/articles" className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
      {status && <input type="hidden" name="status" value={status} />}

      <div>
        <label htmlFor="filter-category" className="mb-1 block text-sm font-semibold text-ink">
          Section
        </label>
        <select id="filter-category" name="category" defaultValue={categoryId || ""} className={selectClass}>
          <option value="">All sections</option>
          {options.categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="filter-author" className="mb-1 block text-sm font-semibold text-ink">
          Reporter
        </label>
        <select id="filter-author" name="author" defaultValue={authorId || ""} className={selectClass}>
          <option value="">All reporters</option>
          {options.authors.map((author) => (
            <option key={author.id} value={author.id}>
              {author.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-4">
        <button type="submit" className="border border-ink px-5 py-2 text-sm font-semibold text-ink hover:bg-surface">
          Filter
        </button>
        {hasFilter && (
          <Link
            href={status ? `/admin/articles?status=${status}` : "/admin/articles"}
            className="text-sm text-muted hover:underline"
          >
            Clear
          </Link>
        )}
      </div>
    </form>
  );
}
