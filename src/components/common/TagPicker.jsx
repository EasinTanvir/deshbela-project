export default function TagPicker({ tags, selectedIds, error, maxTags, showLabel = false }) {
  return (
    <fieldset aria-describedby={error ? "article-tagIds-error" : "article-tagIds-hint"}>
      <legend className={showLabel ? "mb-1 text-sm font-semibold text-ink" : "sr-only"}>Tags</legend>
      <p id="article-tagIds-hint" className="mb-3 text-xs text-muted">
        Pick up to {maxTags} tags that describe the story.
      </p>
      <ul className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <li key={tag.id}>
            <label className="inline-flex cursor-pointer items-center rounded-full border border-line px-3 py-1 text-sm text-ink hover:border-ink/40 has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-paper has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary/30">
              <input
                type="checkbox"
                name="tagIds"
                value={tag.id}
                defaultChecked={selectedIds.includes(tag.id)}
                className="sr-only"
              />
              {tag.name}
            </label>
          </li>
        ))}
      </ul>
      {error && (
        <p id="article-tagIds-error" className="mt-2 text-sm text-brand">
          {error}
        </p>
      )}
    </fieldset>
  );
}
