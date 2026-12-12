import { notFound } from "next/navigation";
import { deleteDraft, saveArticleChanges } from "@/actions/reporter/articleActions";
import ActionButton from "@/components/common/ActionButton";
import EditorFeedback from "@/components/common/EditorFeedback";
import StatusLabel from "@/components/common/StatusLabel";
import ArticleForm from "@/components/pages/reporter/ArticleForm";
import ArticlePreview from "@/components/pages/reporter/ArticlePreview";
import { canReporterEdit } from "@/lib/articleStatus";
import { requireReporter } from "@/lib/currentUser";
import { formatDay } from "@/lib/formatDate";
import { getArticleFormOptions, getPayRate, getReporterArticle } from "@/lib/reporterData";

export default async function ArticleEditor({ params }) {
  const user = await requireReporter();
  const { id } = await params;
  const article = await getReporterArticle(user.id, id);
  if (!article) notFound();

  const isEditable = canReporterEdit(article.status);
  const options = isEditable ? await getArticleFormOptions(user.id) : null;
  const payRate = await getPayRate(user.id);
  const lastChanged = article.updatedAt || article.publishedAt;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
        <StatusLabel status={article.status} />
        {lastChanged && (
          <span>
            Last changed on <time dateTime={lastChanged}>{formatDay(lastChanged)}</time>
          </span>
        )}
      </div>

      <EditorFeedback reviews={article.reviews} />

      {isEditable ? (
        <section className="max-w-3xl">
          <ArticleForm
            action={saveArticleChanges}
            articleId={article.id}
            options={options}
            draftLabel="Save changes"
            initialValues={{
              title: article.title,
              slug: article.slug,
              categoryId: article.categoryId || "",
              summary: article.metaDescription,
              body: article.body,
              metaTitle: article.metaTitle === article.title ? "" : article.metaTitle || "",
              photoId: article.featuredImageId || "",
              tagIds: article.tagIds,
            }}
          />

          {article.status === "DRAFT" && (
            <div className="mt-8 border-t border-line pt-5">
              <p className="mb-2 text-sm text-muted">Don&apos;t need this draft any more?</p>
              <ActionButton
                action={deleteDraft}
                fields={{ articleId: article.id }}
                className="text-sm font-semibold text-brand hover:underline"
                confirmText="Delete this draft?"
              >
                Delete this draft
              </ActionButton>
            </div>
          )}
        </section>
      ) : (
        <ArticlePreview article={article} payRate={payRate} />
      )}
    </div>
  );
}
