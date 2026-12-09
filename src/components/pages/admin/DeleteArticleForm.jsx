import { removeStaffArticle } from "@/actions/admin/articleActions";
import ActionButton from "@/components/common/ActionButton";

export default function DeleteArticleForm({ articleId }) {
  return (
    <details className="max-w-3xl border-t border-line pt-5">
      <summary className="cursor-pointer text-sm font-semibold text-brand">Delete this article</summary>
      <div className="mt-3">
        <p className="mb-3 text-sm text-ink">
          The article, its authors, tags and review history will be removed. This can not be undone.
        </p>
        <ActionButton
          action={removeStaffArticle}
          fields={{ articleId }}
          className="bg-brand px-5 py-2 text-sm font-semibold text-paper hover:bg-brand-dark"
          busyText="Deleting..."
        >
          Yes, delete the article
        </ActionButton>
      </div>
    </details>
  );
}
