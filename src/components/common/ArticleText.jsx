import MediaImage from "@/components/common/MediaImage";

export default function ArticleText({ article }) {
  const paragraphs = article.body.split("\n\n").filter(Boolean);

  return (
    <article>
      <p className="text-xs font-semibold uppercase tracking-wide text-brand">
        {article.category ? article.category.name : "No section"}
      </p>
      <h2 className="mt-1 font-serif text-3xl font-bold leading-tight text-ink">{article.title}</h2>
      <p className="mt-2 text-lg leading-relaxed text-muted">{article.metaDescription}</p>
      {article.image && (
        <figure className="mt-4">
          <div className="relative aspect-[3/2] bg-surface">
            <MediaImage file={article.image} alt={article.imageAlt} sizes="(min-width: 1024px) 700px, 100vw" />
          </div>
          <figcaption className="mt-1 text-xs text-muted">{article.imageAlt}</figcaption>
        </figure>
      )}
      <div className="mt-4 space-y-4 leading-relaxed text-ink">
        {paragraphs.map((paragraph, index) =>
          /^#{2,3}\s/.test(paragraph) ? (
            <h3 key={index} className="pt-2 font-serif text-xl font-bold text-ink">
              {paragraph.replace(/^#{2,3}\s+/, "")}
            </h3>
          ) : (
            <p key={index}>{paragraph}</p>
          ),
        )}
      </div>
    </article>
  );
}
