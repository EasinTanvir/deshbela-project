import Link from "next/link";

const WINDOW = 4;

function pageLink(basePath, query, page) {
  const search = new URLSearchParams(query);
  if (page > 1) search.set("page", String(page));
  const text = search.toString();
  return text ? `${basePath}?${text}` : basePath;
}

function visiblePages(page, totalPages) {
  if (totalPages <= WINDOW + 1) return Array.from({ length: totalPages }, (_, index) => index + 1);

  const start = Math.min(Math.max(page - 1, 1), totalPages - WINDOW + 1);
  const end = start + WINDOW - 1;
  const pages = [];

  if (start > 1) pages.push(1);
  if (start > 2) pages.push("gap");
  for (let number = start; number <= end; number += 1) pages.push(number);
  if (end < totalPages - 1) pages.push("gap");
  if (end < totalPages) pages.push(totalPages);

  return pages;
}

const itemClass = "border border-line px-3 py-1.5 text-sm text-ink hover:bg-surface";

export default function Pagination({ basePath, query = {}, page, totalPages }) {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label="Pages" className="flex flex-wrap items-center justify-center gap-2">
      {page > 1 && (
        <Link href={pageLink(basePath, query, page - 1)} className={itemClass}>
          Previous
        </Link>
      )}
      {visiblePages(page, totalPages).map((number, index) =>
        number === "gap" ? (
          <span key={`gap-${index}`} className="px-1 text-muted">
            ...
          </span>
        ) : (
          <Link
            key={number}
            href={pageLink(basePath, query, number)}
            aria-current={number === page ? "page" : undefined}
            className={number === page ? "border border-ink bg-ink px-3 py-1.5 text-sm font-semibold text-paper" : itemClass}
          >
            {number}
          </Link>
        ),
      )}
      {page < totalPages && (
        <Link href={pageLink(basePath, query, page + 1)} className={itemClass}>
          Next
        </Link>
      )}
    </nav>
  );
}
