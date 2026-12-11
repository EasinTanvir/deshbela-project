import SectionTitle from "@/components/common/SectionTitle";
import CommentForm from "@/components/pages/article/CommentForm";
import CommentItem from "@/components/pages/article/CommentItem";

export default function CommentSection({ comments, articleId, isLoggedIn, canDelete }) {
  return (
    <section id="comments" aria-label="Comments">
      <SectionTitle title={`Comments (${comments.total})`} />

      <CommentForm articleId={articleId} isLoggedIn={isLoggedIn} />

      {comments.threads.length === 0 ? (
        <p className="mt-4 text-sm text-muted">No comments yet.</p>
      ) : (
        <ul className="mt-2 divide-y divide-line">
          {comments.threads.map((comment) => (
            <li key={comment.id} className="py-4">
              <CommentItem comment={comment} canDelete={canDelete} />
              {comment.replies.length > 0 && (
                <ul className="mt-3 space-y-3 border-l-2 border-line pl-4">
                  {comment.replies.map((reply) => (
                    <li key={reply.id}>
                      <CommentItem comment={reply} canDelete={canDelete} />
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
