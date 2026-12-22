"use client";

import { LoaderCircle, RefreshCw, Sparkles, WandSparkles, X } from "lucide-react";
import { useEffect } from "react";

const EXAMPLES = {
  summary: "Example: make it shorter, or mention that it starts next week",
  body: "Example: change the second paragraph, add this quote from the mayor: ..., the meeting was on 12 December",
  metaTitle: "Example: put Dhaka first, or make it shorter",
};

const STARTS_FROM = {
  summary: "Empty. The AI will write it from your description.",
  body: "Empty. The AI will write it from your headline.",
  metaTitle: "Empty. The AI will write it from your headline.",
};

export default function AiWriterModal({ field, label, draft, onDraft, instruction, onInstruction, text, onText, pending, error, onGenerate, onRegenerate, onInsert, onClose }) {
  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === "Escape") onClose();
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [onClose]);

  const isLong = field === "body";
  const draftHeight = isLong ? "h-48 lg:h-60" : "h-28";
  const resultHeight = isLong ? "h-80 lg:h-[27rem]" : "h-64";

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/50 p-0 sm:items-center sm:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="ai-writer-title"
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[95vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-2xl bg-paper shadow-xl sm:rounded-2xl"
      >
        <header className="flex items-center gap-3 border-b border-line px-5 py-4 sm:px-6">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 id="ai-writer-title" className="text-lg font-semibold text-ink">
              AI writing helper
            </h2>
            <p className="text-sm text-muted">{label}. Nothing is written until you click Generate. Check every fact before you send.</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="flex h-9 w-9 items-center justify-center rounded-lg text-muted hover:bg-desk hover:text-ink">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </header>

        <div className="grid flex-1 gap-6 overflow-y-auto p-5 sm:p-6 md:grid-cols-2">
          <div className="flex flex-col">
            <label htmlFor="ai-draft" className="mb-2 text-sm font-semibold text-ink">
              Your {label.toLowerCase()}
            </label>
            <textarea
              id="ai-draft"
              value={draft}
              onChange={(event) => onDraft(event.target.value)}
              placeholder={STARTS_FROM[field]}
              className={`${draftHeight} w-full resize-none rounded-xl border border-line bg-paper px-4 py-3 text-sm leading-6 text-ink outline-none placeholder:text-muted/70 focus:border-primary`}
            />
            <label htmlFor="ai-instruction" className="mb-2 mt-4 text-sm font-semibold text-ink">
              What should change? <span className="font-normal text-muted">(optional)</span>
            </label>
            <textarea
              id="ai-instruction"
              value={instruction}
              onChange={(event) => onInstruction(event.target.value)}
              placeholder={EXAMPLES[field]}
              maxLength={500}
              className="h-24 w-full resize-none rounded-xl border border-line bg-paper px-4 py-3 text-sm leading-6 text-ink outline-none placeholder:text-muted/70 focus:border-primary"
            />
            <button
              type="button"
              onClick={onGenerate}
              disabled={pending}
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-ink px-4 py-3 text-sm font-semibold text-paper hover:bg-ink/90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <WandSparkles className="h-4 w-4" aria-hidden="true" />
              {text.trim() ? "Update with AI" : "Generate with AI"}
            </button>
          </div>

          <div className="flex flex-col">
            <label htmlFor="ai-result" className="mb-2 text-sm font-semibold text-ink">
              Generated text
            </label>
            <div className={`relative ${resultHeight}`}>
              <textarea
                id="ai-result"
                value={text}
                onChange={(event) => onText(event.target.value)}
                readOnly={pending}
                placeholder={pending ? "" : "Click Generate to write the text."}
                className="h-full w-full resize-none rounded-xl border border-ink/80 bg-desk/40 px-4 py-3 text-sm leading-6 text-ink outline-none placeholder:text-center placeholder:text-muted focus:border-primary"
              />
              {pending && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-xl bg-paper/80 text-sm text-muted" role="status">
                  <LoaderCircle className="h-6 w-6 animate-spin text-primary motion-reduce:animate-none" aria-hidden="true" />
                  Writing...
                </div>
              )}
            </div>
            {error ? <p className="mt-2 text-sm text-brand">{error}</p> : <p className="mt-2 text-xs text-muted">You can edit the text here before you insert it.</p>}
          </div>
        </div>

        <footer className="flex items-center justify-between gap-3 border-t border-line px-5 py-4 sm:px-6">
          <button type="button" onClick={onClose} className="rounded-xl border border-line px-4 py-2.5 text-sm font-semibold text-ink hover:bg-desk">
            Cancel
          </button>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onRegenerate}
              disabled={pending || !text.trim()}
              className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-sm font-semibold text-ink hover:bg-desk disabled:opacity-50"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Regenerate
            </button>
            <button
              type="button"
              onClick={onInsert}
              disabled={pending || !text.trim()}
              className="rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-paper hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-50"
            >
              Insert text
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
