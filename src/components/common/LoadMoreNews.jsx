"use client";

import { useEffect, useRef, useState } from "react";
import NewsCard from "@/components/common/NewsCard";

export default function LoadMoreNews({ articles, pageSize = 6, showCategory = false, showExcerpt = false, columns = 3, layout = "grid" }) {
  const [shown, setShown] = useState(pageSize);
  const endRef = useRef(null);
  const hasMore = shown < articles.length;

  useEffect(() => {
    if (!hasMore || !endRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setShown((count) => count + pageSize);
      },
      { rootMargin: "200px" },
    );
    observer.observe(endRef.current);
    return () => observer.disconnect();
  }, [hasMore, pageSize, shown]);

  if (articles.length === 0) return null;

  return (
    <div>
      <ul
        className={
          layout === "list"
            ? "divide-y divide-line"
            : `grid gap-x-6 gap-y-6 sm:grid-cols-2 sm:gap-y-8 ${columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`
        }
      >
        {articles.slice(0, shown).map((article) => (
          <li key={article.id} className={layout === "list" ? "py-6 first:pt-0" : undefined}>
            <NewsCard
              article={article}
              variant={layout === "list" ? "row" : "default"}
              showSummary={!showExcerpt}
              showExcerpt={showExcerpt}
              showCategory={showCategory}
              compact
            />
          </li>
        ))}
      </ul>

      {hasMore && (
        <div ref={endRef} className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShown((count) => count + pageSize)}
            className="border border-ink px-8 py-2.5 text-sm font-semibold text-ink hover:bg-ink hover:text-paper"
          >
            Show more
          </button>
        </div>
      )}
    </div>
  );
}
