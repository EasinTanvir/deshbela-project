"use client";

import { Fragment, useState } from "react";
import InTextAd from "@/components/pages/article/InTextAd";
import { adSpotsFor } from "@/lib/inTextAds";

const firstLetter =
  "first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:font-serif first-letter:text-[4.2rem] first-letter:font-bold first-letter:leading-[0.8] first-letter:text-ink";

function readBlock(text) {
  const heading = text.match(/^#{2,3}\s+(.+)$/);
  if (heading) return { type: "heading", text: heading[1] };
  return { type: "paragraph", text };
}

export default function ArticleText({ paragraphs, inTextAd }) {
  const blocks = paragraphs.map((text) => readBlock(text.trim())).filter((block) => block.text);
  const adSpots = adSpotsFor(blocks, inTextAd);
  const adNumbers = [...adSpots];
  const canFold = blocks.length > 3;
  const [open, setOpen] = useState(!canFold);
  const firstParagraph = blocks.findIndex((block) => block.type === "paragraph");

  return (
    <div>
      <div className={open ? "" : "max-h-80 overflow-hidden"}>
        <div className="space-y-5 font-body text-[19px] leading-[1.75] text-ink">
          {blocks.map((block, index) => (
            <Fragment key={index}>
              {block.type === "heading" ? (
                <h2 className="pt-3 font-serif text-2xl font-bold leading-snug text-ink">{block.text}</h2>
              ) : (
                <p className={index === firstParagraph ? firstLetter : undefined}>{block.text}</p>
              )}
              {adSpots.has(index) && <InTextAd ad={inTextAd} number={adNumbers.indexOf(index) + 1} />}
            </Fragment>
          ))}
        </div>
      </div>

      {canFold && (
        <div className="mt-5 flex items-center gap-4">
          <span className="h-px flex-1 bg-line" />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            className="border border-ink px-8 py-2.5 text-sm font-semibold uppercase tracking-wider text-ink hover:bg-ink hover:text-paper"
          >
            {open ? "Show less" : "Continue reading"}
          </button>
          <span className="h-px flex-1 bg-line" />
        </div>
      )}
    </div>
  );
}
