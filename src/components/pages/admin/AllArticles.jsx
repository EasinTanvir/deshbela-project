import Link from "next/link";
import StatusFilter from "@/components/common/StatusFilter";
import ArticleFilters from "@/components/pages/admin/ArticleFilters";
import StaffArticleTable from "@/components/pages/admin/StaffArticleTable";
import { getAllArticles, getArticleCounts, getArticleFilterOptions } from "@/lib/adminArticleData";
import { statusFromSlug } from "@/lib/articleStatus";
import { requireEditor } from "@/lib/currentUser";

const notices = {
  draft: "The article has been saved as a draft.",
  now: "The article has been published.",
  schedule: "The article has been scheduled.",
  deleted: "The article has been deleted.",
};

export default async function AllArticles({ searchParams }) {
  await requireEditor();
  const params = await searchParams;
  const activeStatus = statusFromSlug(params.status);
  const categoryId = typeof params.category === "string" ? params.category : "";
  const authorId = typeof params.author === "string" ? params.author : "";
  const notice = notices[params.saved];

  const [articles, counts, options] = await Promise.all([
    getAllArticles(),
    getArticleCounts(),
    getArticleFilterOptions(),
  ]);

  const shown = articles.filter(
    (article) =>
      (!activeStatus || article.status === activeStatus) &&
      (!categoryId || article.categoryId === categoryId) &&
      (!authorId || article.authors.some((author) => author.id === authorId)),
  );

  return (
    <div className="space-y-6">
      {notice && (
        <p role="status" className="border border-line bg-surface px-3 py-2 text-sm text-ink">
          {notice}
        </p>
      )}

      <div className="flex justify-end">
        <Link href="/admin/articles/new" className="bg-brand px-5 py-2.5 text-sm font-semibold text-paper hover:bg-brand-dark">
          New article
        </Link>
      </div>

      <StatusFilter
        counts={counts}
        activeSlug={activeStatus ? params.status : null}
        total={articles.length}
        basePath="/admin/articles"
      />

      <ArticleFilters
        options={options}
        status={activeStatus ? params.status : ""}
        categoryId={categoryId}
        authorId={authorId}
      />

      <p className="text-sm text-muted">
        Showing {shown.length} of {articles.length} articles
      </p>

      {shown.length === 0 ? (
        <p className="border-y border-line py-10 text-center text-muted">No articles match these filters.</p>
      ) : (
        <StaffArticleTable articles={shown} />
      )}
    </div>
  );
}
