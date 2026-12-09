import Link from "next/link";
import { removeTag } from "@/actions/admin/tagActions";

export default function TagTable({ tags }) {
  return (
    <ul className="grid border-t border-line sm:grid-cols-2 sm:gap-x-8">
      {tags.map((tag) => (
        <li key={tag.id} className="flex items-center gap-4 border-b border-line py-2.5">
          <div className="min-w-0 flex-1">
            <span className="text-ink">{tag.name}</span>
            <span className="ml-2 text-xs text-muted">
              {tag.articleCount} {tag.articleCount === 1 ? "article" : "articles"}
            </span>
          </div>
          <Link href={`/admin/tags?edit=${tag.id}`} className="text-sm font-semibold text-ink hover:underline">
            Edit
          </Link>
          <form action={removeTag}>
            <input type="hidden" name="tagId" value={tag.id} />
            <button
              type="submit"
              aria-label={`Delete the tag ${tag.name}`}
              className="text-sm font-semibold text-brand hover:underline"
            >
              Delete
            </button>
          </form>
        </li>
      ))}
    </ul>
  );
}
