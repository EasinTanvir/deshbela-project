import { notFound } from "next/navigation";
import { deleteOwnArticle, saveArticleChanges } from "@/actions/reporter/articleActions";
import ActionButton from "@/components/common/ActionButton";
import EditorFeedback from "@/components/common/EditorFeedback";
import StatusLabel from "@/components/common/StatusLabel";
import ArticleForm from "@/components/pages/reporter/ArticleForm";
import ArticleStatusNote from "@/components/pages/reporter/ArticleStatusNote";
import { isOnSite } from "@/lib/articleStatus";
import { requireReporter } from "@/lib/currentUser";
import { formatDay } from "@/lib/formatDate";
import { getArticleFormOptions, getPayRate, getReporterArticle } from "@/lib/reporterData";
import { canUseAiTools } from "@/lib/subscription/access";

export default async function ArticleEditor({ params }) {
  const user = await requireReporter();
  const { id } = await params;
  const article = await getReporterArticle(user.id, id);
  if (!article) notFound();

  const [options, payRate, aiTools] = await Promise.all([getArticleFormOptions(user.id), getPayRate(user.id), canUseAiTools(user)]);
  const showsNote = isOnSite(article.status) || article.status === "IN_REVIEW";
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
        <ActionButton
          action={deleteOwnArticle}
          fields={{ articleId: article.id }}
          className="ml-auto rounded-lg px-3 py-1.5 text-sm font-semibold text-muted hover:bg-brand-soft hover:text-brand"
          confirmText={article.status === "PUBLISHED" ? "Delete this article? It will be removed from the site. This can not be undone." : "Delete this article? This can not be undone."}
        >
          Delete article
        </ActionButton>
      </div>

      <EditorFeedback reviews={article.reviews} />

      {showsNote && <ArticleStatusNote article={article} payRate={payRate} />}

      <section>
        <ArticleForm
          action={saveArticleChanges}
          articleId={article.id}
          options={options}
          aiTools={aiTools}
          draftLabel="Save changes"
          canSend={!isOnSite(article.status)}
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
    </div>
  );
}
