"use client";

import { ImageDown } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import PhotoCardDialog from "@/components/pages/article/PhotoCardDialog";
import { formatDay } from "@/lib/formatDate";

export default function PhotoCardButton({ article, site, url }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const card = useMemo(
    () => ({
      slug: article.slug,
      title: article.title,
      image: article.image,
      date: formatDay(article.publishedAt),
      siteName: site.name,
      logoUrl: site.logoUrl,
    }),
    [article, site],
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 border border-line px-2 py-1 text-xs font-semibold text-ink hover:border-ink"
      >
        <ImageDown className="h-3.5 w-3.5" aria-hidden="true" />
        Photo card
      </button>
      {open && <PhotoCardDialog card={card} url={url} onClose={close} />}
    </>
  );
}
