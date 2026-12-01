"use client";

import { useState } from "react";

export default function ArticleText({ paragraphs }) {
  const canFold = paragraphs.length > 2;
  const [open, setOpen] = useState(!canFold);

  return (
    <div>
      <div className={open ? "" : "relative max-h-56 overflow-hidden"}>
        <div className="space-y-5 text-[17px] leading-8 text-ink">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {!open && <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-paper to-transparent" />}
      </div>

      {canFold && (
        <div className="mt-4 flex justify-center border-t border-line pt-4">
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            className="border border-ink px-8 py-2.5 text-sm font-semibold text-ink hover:bg-ink hover:text-paper"
          >
            {open ? "Show less" : "Show more"}
          </button>
        </div>
      )}
    </div>
  );
}
