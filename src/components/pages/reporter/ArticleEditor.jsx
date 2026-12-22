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
import { canUseAiTools } from "@/lib/subscription/access";

export default async function ArticleEditor({ params }) {
  const user = await requireReporter();
  const { id } = await params;
  const article = await getReporterArticle(user.id, id);
  if (!article) notFound();

  const isEditable = canReporterEdit(article.status);
  const options = isEditable ? await getArticleFormOptions(user.id) : null;
  const [payRate, aiTools] = await Promise.all([getPayRate(user.id), canUseAiTools(user)]);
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
        {isEditable && article.status === "DRAFT" && (
          <ActionButton
            action={deleteDraft}
            fields={{ articleId: article.id }}
            className="ml-auto rounded-lg px-3 py-1.5 text-sm font-semibold text-muted hover:bg-brand-soft hover:text-brand"
            confirmText="Delete this draft?"
          >
            Delete draft
          </ActionButton>
        )}
      </div>

      <EditorFeedback reviews={article.reviews} />

      {isEditable ? (
        <section>
          <ArticleForm
            action={saveArticleChanges}
            articleId={article.id}
            options={options}
            aiTools={aiTools}
            draftLabel="Save changes"
            selectedPhoto={
              article.featuredImageId
                ? { id: article.featuredImageId, file: article.image, altText: article.imageAlt }
                : null
            }
            initialValues={{
              title: article.title,
              categoryId: article.categoryId || "",
              summary: article.metaDescription,
              body: article.body,
              metaTitle: article.metaTitle === article.title ? "" : article.metaTitle || "",
              photoId: article.featuredImageId || "",
              tagIds: article.tagIds,
            }}
          />
        </section>
      ) : (
        <ArticlePreview article={article} payRate={payRate} />
      )}
    </div>
  );
}
