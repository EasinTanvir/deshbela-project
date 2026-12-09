import { removeStaffArticle } from "@/actions/admin/articleActions";

export default function DeleteArticleForm({ articleId }) {
  return (
    <details className="max-w-3xl border-t border-line pt-5">
      <summary className="cursor-pointer text-sm font-semibold text-brand">Delete this article</summary>
      <form action={removeStaffArticle} className="mt-3">
        <input type="hidden" name="articleId" value={articleId} />
        <p className="mb-3 text-sm text-ink">
          The article, its authors, tags and review history will be removed. This can not be undone.
        </p>
        <button type="submit" className="bg-brand px-5 py-2 text-sm font-semibold text-paper hover:bg-brand-dark">
          Yes, delete the article
        </button>
      </form>
    </details>
  );
}
