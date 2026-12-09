import { approveComment, removeComment } from "@/actions/admin/commentActions";
import ActionButton from "@/components/common/ActionButton";
import SectionTitle from "@/components/common/SectionTitle";
import { requireEditor } from "@/lib/currentUser";
import { getCommentsForModeration } from "@/lib/engagementData";
import formatDate from "@/lib/formatDate";

export default async function CommentModeration() {
  await requireEditor();
  const comments = await getCommentsForModeration();
  const waiting = comments.filter((comment) => comment.status === "PENDING");
  const shown = comments.filter((comment) => comment.status === "APPROVED");

  return (
    <div className="space-y-10">
      <section>
        <SectionTitle title={`Waiting for approval (${waiting.length})`} />
        <CommentList comments={waiting} canApprove empty="No comment is waiting." />
      </section>

      <section>
        <SectionTitle title={`Shown on the site (${shown.length})`} />
        <CommentList comments={shown} empty="No comment is shown yet." />
      </section>
    </div>
  );
}

function CommentList({ comments, canApprove = false, empty }) {
  if (comments.length === 0) {
    return <p className="border-y border-line py-8 text-center text-muted">{empty}</p>;
  }

  return (
    <ul className="divide-y divide-line border-y border-line">
      {comments.map((comment) => (
        <li key={comment.id} className="py-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-semibold text-ink">{comment.readerName}</p>
            <time dateTime={comment.createdAt} className="text-xs text-muted">
              {formatDate(comment.createdAt)}
            </time>
          </div>
          <p className="text-sm text-muted">On {comment.articleTitle}</p>
          <p className="mt-1 leading-relaxed text-ink">{comment.body}</p>
          <div className="mt-2 flex items-center gap-4 text-sm">
            {canApprove && (
              <ActionButton
                action={approveComment}
                fields={{ commentId: comment.id }}
                className="font-semibold text-ink hover:underline"
              >
                Approve
              </ActionButton>
            )}
            <ActionButton
              action={removeComment}
              fields={{ commentId: comment.id }}
              className="font-semibold text-brand hover:underline"
              confirmText="Delete this comment?"
            >
              Delete
            </ActionButton>
          </div>
        </li>
      ))}
    </ul>
  );
}
