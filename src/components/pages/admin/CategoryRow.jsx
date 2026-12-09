import Link from "next/link";
import ActionButton from "@/components/common/ActionButton";
import { removeCategory } from "@/actions/admin/categoryActions";

export default function CategoryRow({ category, isChild }) {
  const canDelete = category.articleCount === 0 && (!category.children || category.children.length === 0);

  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-1 py-2.5 ${isChild ? "pl-6" : ""}`}>
      <div className="min-w-0 flex-1">
        <span className={isChild ? "text-ink" : "font-serif text-lg font-semibold text-ink"}>{category.name}</span>
        <span className="ml-2 text-xs text-muted">
          /category/{category.slug} · {category.articleCount} {category.articleCount === 1 ? "article" : "articles"}
        </span>
      </div>
      <div className="flex items-center gap-4 text-sm">
        <Link href={`/admin/categories?edit=${category.id}`} className="font-semibold text-ink hover:underline">
          Edit
        </Link>
        {canDelete && (
          <ActionButton
            action={removeCategory}
            fields={{ categoryId: category.id }}
            className="font-semibold text-brand hover:underline"
            label={`Delete the section ${category.name}`}
          >
            Delete
          </ActionButton>
        )}
      </div>
    </div>
  );
}
