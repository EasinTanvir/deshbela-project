import Link from "next/link";
import CategoryBadge from "@/components/common/CategoryBadge";
import PublishedDate from "@/components/common/PublishedDate";
import BookmarkButton from "@/components/pages/article/BookmarkButton";
import PrintButton from "@/components/pages/article/PrintButton";
import ShareLinks from "@/components/common/ShareLinks";

export default function ArticleHeader({ article, articleUrl, isLoggedIn, isSaved }) {
  return (
    <header>
      {article.sponsorName && (
        <p className="mb-3 inline-block bg-article-sponsored-bg px-2 py-1 text-xs font-semibold uppercase tracking-wider text-article-sponsored">
          Sponsored by {article.sponsorName}
        </p>
      )}

      <div>
        <CategoryBadge category={article.category} />
        {article.isMembersOnly && (
          <span className="ml-2 border-l border-line pl-2 text-xs font-semibold uppercase tracking-wider text-muted">
            Members only
          </span>
        )}
      </div>

      <h1 className="mt-3 font-serif text-[2rem] font-bold leading-[1.15] tracking-tight text-ink text-balance md:text-[2.6rem] lg:text-5xl">
        {article.title}
      </h1>
      <p className="mt-4 font-body text-xl italic leading-relaxed text-ink/70 md:text-[1.4rem]">{article.metaDescription}</p>

      <div className="mt-6 flex flex-col gap-4 border-y border-ink py-3 sm:flex-row sm:items-center sm:justify-between print:flex-row">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-ink">
            By{" "}
            {article.authors.map((author, index) => (
              <span key={author.id}>
                {index > 0 && " and "}
                <Link href={`/author/${author.slug}`} className="font-bold hover:underline">
                  {author.name}
                </Link>
              </span>
            ))}
          </p>
          {article.authors.length === 1 && article.authors[0].designation && (
            <p className="text-xs text-muted">{article.authors[0].designation}</p>
          )}
          <div className="mt-0.5">
            <PublishedDate date={article.publishedAt} />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 print:hidden">
          <ShareLinks url={articleUrl} title={article.title} />
          <PrintButton />
          <BookmarkButton articleId={article.id} isLoggedIn={isLoggedIn} isSaved={isSaved} />
        </div>
      </div>
    </header>
  );
}
