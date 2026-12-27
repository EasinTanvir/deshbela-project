import Link from "next/link";
import { notFound } from "next/navigation";
import ApprovedBy from "@/components/common/ApprovedBy";
import ArticleEarnings from "@/components/common/ArticleEarnings";
import StatusLabel from "@/components/common/StatusLabel";
import DeleteArticleForm from "@/components/pages/admin/DeleteArticleForm";
import StaffArticleForm from "@/components/pages/admin/StaffArticleForm";
import { getArticleForStaff, getStaffArticleFormOptions } from "@/lib/adminArticleData";
import { requireEditor } from "@/lib/currentUser";
import { isoToDhakaInput } from "@/lib/dhakaTime";
import { getArticleEarningsFor } from "@/lib/earningsData";
import { formatDay } from "@/lib/formatDate";

function publishModeFor(status) {
  if (status === "PUBLISHED") return "now";
  if (status === "SCHEDULED") return "schedule";
  if (status === "IN_REVIEW" || status === "REJECTED") return "keep";
  return "draft";
}

export default async function StaffArticleEditor({ params }) {
  const user = await requireEditor();
  const { id } = await params;
  const article = await getArticleForStaff(id);
  if (!article) notFound();

  const earnings = article.status === "PUBLISHED" ? await getArticleEarningsFor(user, article.id) : null;
  const lastChanged = article.updatedAt || article.publishedAt;
  const options = await getStaffArticleFormOptions();

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
        <StatusLabel status={article.status} />
        <ApprovedBy approver={article.approvedBy} className="text-sm" />
        {lastChanged && (
          <span>
            Last changed on <time dateTime={lastChanged}>{formatDay(lastChanged)}</time>
          </span>
        )}
        {article.status === "PUBLISHED" && (
          <Link href={`/news/${article.slug}`} className="font-semibold text-primary hover:underline">
            View on the site
          </Link>
        )}
        <DeleteArticleForm articleId={article.id} />
      </div>

      {earnings && <ArticleEarnings earnings={earnings} />}

      {article.status === "IN_REVIEW" && (
        <p className="border border-line bg-surface px-3 py-2 text-sm text-ink">
          This article is waiting for review.{" "}
          <Link href={`/admin/reviews/${article.id}`} className="font-semibold text-primary hover:underline">
            Review it now
          </Link>
        </p>
      )}

      {article.status === "REJECTED" && (
        <p className="border border-line bg-surface px-3 py-2 text-sm text-ink">
          This article was sent back to the reporter. You can still change it here.
        </p>
      )}

      <section>
        <StaffArticleForm
          articleId={article.id}
          options={options}
          selectedPhoto={
            article.featuredImageId
              ? { id: article.featuredImageId, file: article.image, altText: article.imageAlt }
              : null
          }
          initialValues={{
            title: article.title,
            categoryId: article.categoryId || "",
            summary: article.metaDescription || "",
            body: article.body,
            metaTitle: article.metaTitle === article.title ? "" : article.metaTitle || "",
            photoId: article.featuredImageId || "",
            tagIds: article.tagIds,
            authorIds: article.authors.map((author) => author.id),
            isFeatured: article.isFeatured,
            isBreaking: article.isBreaking,
            publishMode: publishModeFor(article.status),
            scheduledAt: isoToDhakaInput(article.scheduledAt),
          }}
        />
      </section>
    </div>
  );
}
