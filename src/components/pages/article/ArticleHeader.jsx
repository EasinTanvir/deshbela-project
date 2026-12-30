import Link from "next/link";
import CategoryBadge from "@/components/common/CategoryBadge";
import CopyLinkButton from "@/components/common/CopyLinkButton";
import PublishedDate from "@/components/common/PublishedDate";
import BookmarkButton from "@/components/pages/article/BookmarkButton";
import PhotoCardButton from "@/components/pages/article/PhotoCardButton";
import PrintButton from "@/components/pages/article/PrintButton";
import ShareLinks from "@/components/common/ShareLinks";

export default function ArticleHeader({ article, articleUrl, site, isLoggedIn, isSaved }) {
  const cardArticle = { slug: article.slug, title: article.title, image: article.image, publishedAt: article.publishedAt };

  return (
    <header>
      {article.sponsorName && (
        <p className="mb-3 inline-block bg-article-sponsored-bg px-2 py-1 text-xs font-semibold uppercase tracking-wider text-article-sponsored">
          Sponsored by {article.sponsorName}
        </p>
      )}

      <div>
        <CategoryBadge category={article.category} />
      </div>

      <h1 id="article-title" className="mt-3 text-center font-serif text-[1.4rem] font-bold leading-[1.25] tracking-tight text-ink text-balance md:text-left md:text-[2.1rem] md:leading-[1.2] lg:text-[2.4rem]">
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

        <div className="flex flex-col gap-2 print:hidden">
          <ShareLinks url={articleUrl} title={article.title} withCopyLink={false} />
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <CopyLinkButton url={articleUrl} />
            <PhotoCardButton article={cardArticle} site={{ name: site.name, logoUrl: site.logoUrl }} url={articleUrl} />
            <PrintButton />
            <BookmarkButton articleId={article.id} isLoggedIn={isLoggedIn} isSaved={isSaved} />
          </div>
        </div>
      </div>
    </header>
  );
}
