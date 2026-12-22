import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleText from "@/components/common/ArticleText";
import EditorFeedback from "@/components/common/EditorFeedback";
import SectionTitle from "@/components/common/SectionTitle";
import StatusLabel from "@/components/common/StatusLabel";
import ReviewForm from "@/components/pages/admin/ReviewForm";
import { requireEditor } from "@/lib/currentUser";
import { formatDay } from "@/lib/formatDate";
import { getArticleForReview } from "@/lib/reviewData";

export default async function ReviewDesk({ params }) {
  await requireEditor();
  const { id } = await params;
  const article = await getArticleForReview(id);
  if (!article) notFound();

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
        <StatusLabel status={article.status} />
        <span>By {article.authorNames.join(", ")}</span>
        {article.updatedAt && (
          <span>
            Sent on <time dateTime={article.updatedAt}>{formatDay(article.updatedAt)}</time>
          </span>
        )}
      </div>

      <div className="max-w-3xl">
        <ArticleText article={article} />
      </div>

      <EditorFeedback reviews={article.reviews} />

      <section className="max-w-3xl">
        <SectionTitle title="Your decision" />
        {article.status === "IN_REVIEW" ? (
          <ReviewForm articleId={article.id} />
        ) : (
          <p className="text-sm text-ink">
            This article is not waiting for review.{" "}
            <Link href="/admin/reviews" className="font-semibold text-primary hover:underline">
              Back to the review queue
            </Link>
          </p>
        )}
      </section>
    </div>
  );
}
