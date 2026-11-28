export default function TagPicker({ tags, selectedIds, error, maxTags }) {
  return (
    <fieldset aria-describedby={error ? "article-tagIds-error" : undefined}>
      <legend className="mb-1 text-sm font-semibold text-ink">Tags</legend>
      <p className="mb-2 text-xs text-muted">Choose up to {maxTags} tags that describe the story.</p>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-3 lg:grid-cols-4">
        {tags.map((tag) => (
          <li key={tag.id}>
            <label className="flex items-center gap-2 text-sm text-ink">
              <input
                type="checkbox"
                name="tagIds"
                value={tag.id}
                defaultChecked={selectedIds.includes(tag.id)}
                className="h-4 w-4 accent-brand"
              />
              {tag.name}
            </label>
          </li>
        ))}
      </ul>
      {error && (
        <p id="article-tagIds-error" className="mt-1 text-sm text-brand">
          {error}
        </p>
      )}
    </fieldset>
  );
}
