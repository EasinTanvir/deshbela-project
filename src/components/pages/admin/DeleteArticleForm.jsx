import { Trash2 } from "lucide-react";
import { removeStaffArticle } from "@/actions/admin/articleActions";
import ActionButton from "@/components/common/ActionButton";

export default function DeleteArticleForm({ articleId }) {
  return (
    <details className="relative ml-auto">
      <summary className="flex cursor-pointer list-none items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold text-muted hover:bg-brand-soft hover:text-brand">
        <Trash2 className="h-4 w-4" aria-hidden="true" />
        Delete
      </summary>
      <div className="absolute right-0 z-30 mt-2 w-72 rounded-xl border border-line bg-paper p-4 shadow-sm">
        <p className="mb-3 text-sm text-ink">
          The article, its reporters, tags and review history will be removed. This can not be undone.
        </p>
        <ActionButton
          action={removeStaffArticle}
          fields={{ articleId }}
          className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-paper hover:bg-brand-dark"
          busyText="Deleting..."
        >
          Yes, delete the article
        </ActionButton>
      </div>
    </details>
  );
}
