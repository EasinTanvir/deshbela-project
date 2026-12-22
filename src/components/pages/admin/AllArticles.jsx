import Link from "next/link";
import Pagination from "@/components/common/Pagination";
import StatusFilter from "@/components/common/StatusFilter";
import ArticleFilters from "@/components/pages/admin/ArticleFilters";
import StaffArticleTable from "@/components/pages/admin/StaffArticleTable";
import { getAllArticles, getArticleCounts, getArticleFilterOptions } from "@/lib/adminArticleData";
import { statusFromSlug } from "@/lib/articleStatus";
import { requireEditor } from "@/lib/currentUser";

const PAGE_SIZE = 15;

export default async function AllArticles({ searchParams }) {
  await requireEditor();
  const params = await searchParams;
  const activeStatus = statusFromSlug(params.status);
  const categoryId = typeof params.category === "string" ? params.category : "";
  const authorId = typeof params.author === "string" ? params.author : "";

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

  const totalPages = Math.max(1, Math.ceil(shown.length / PAGE_SIZE));
  const requestedPage = Number.parseInt(params.page, 10);
  const page = Math.min(Math.max(requestedPage || 1, 1), totalPages);
  const pageArticles = shown.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const query = {};
  if (activeStatus) query.status = params.status;
  if (categoryId) query.category = categoryId;
  if (authorId) query.author = authorId;

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Link href="/admin/articles/new" className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-paper hover:bg-primary-dark">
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
        Showing {pageArticles.length} of {shown.length} articles
      </p>

      {shown.length === 0 ? (
        <p className="border-y border-line py-10 text-center text-muted">No articles match these filters.</p>
      ) : (
        <StaffArticleTable articles={pageArticles} />
      )}

      <Pagination basePath="/admin/articles" query={query} page={page} totalPages={totalPages} />
    </div>
  );
}
