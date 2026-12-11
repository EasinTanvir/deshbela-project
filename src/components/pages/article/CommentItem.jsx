import { deleteArticleComment } from "@/actions/reporter/commentActions";
import ActionButton from "@/components/common/ActionButton";
import PublishedDate from "@/components/common/PublishedDate";

export default function CommentItem({ comment, canDelete }) {
  return (
    <article>
      <div className="flex flex-wrap items-baseline gap-x-2">
        <p className="text-sm font-semibold text-ink">{comment.userName}</p>
        <PublishedDate date={comment.createdAt} />
      </div>
      <p className="mt-1 text-sm leading-relaxed text-ink">{comment.body}</p>
      {canDelete && (
        <ActionButton
          action={deleteArticleComment}
          fields={{ commentId: comment.id }}
          className="mt-1 text-xs font-semibold text-brand hover:underline"
          confirmText="Delete this comment?"
        >
          Delete
        </ActionButton>
      )}
    </article>
  );
}
