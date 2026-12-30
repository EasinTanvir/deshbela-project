"use client";

import { ImageDown } from "lucide-react";
import { useCallback, useState } from "react";
import PhotoCardDialog from "@/components/pages/article/PhotoCardDialog";
import { formatDay } from "@/lib/formatDate";

function shownText(element, fallback) {
  const text = element ? element.textContent.trim() : "";
  return text || fallback;
}

export default function PhotoCardButton({ article, site, url }) {
  const [card, setCard] = useState(null);
  const close = useCallback(() => setCard(null), []);

  function openCard() {
    const heading = document.getElementById("article-title");
    const time = heading ? heading.closest("header").querySelector("time") : null;

    setCard({
      slug: article.slug,
      title: shownText(heading, article.title),
      image: article.image,
      date: shownText(time, formatDay(article.publishedAt)),
      siteName: site.name,
      logoUrl: site.logoUrl,
      url,
    });
  }

  return (
    <>
      <button
        type="button"
        onClick={openCard}
        className="inline-flex items-center gap-1.5 border border-line px-2 py-1 text-xs font-semibold text-ink hover:border-ink"
      >
        <ImageDown className="h-3.5 w-3.5" aria-hidden="true" />
        Photo card
      </button>
      {card && <PhotoCardDialog card={card} url={url} onClose={close} />}
    </>
  );
}
