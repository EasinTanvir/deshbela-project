"use client";

import { Download, Share2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { drawPhotoCard } from "@/lib/photoCard";

const buttonClass = "inline-flex items-center gap-2 border border-line px-3 py-2 text-sm font-semibold text-ink hover:border-ink disabled:opacity-50";

function cardBlob(canvas) {
  return new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
}

export default function PhotoCardDialog({ card, url, onClose }) {
  const canvasRef = useRef(null);
  const [ready, setReady] = useState(false);
  const fileName = `${card.slug}-photo-card.png`;

  useEffect(() => {
    drawPhotoCard(canvasRef.current, card).then(() => setReady(true));
  }, [card]);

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

  async function download() {
    const blob = await cardBlob(canvasRef.current);
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  async function share() {
    const blob = await cardBlob(canvasRef.current);
    const file = new File([blob], fileName, { type: "image/png" });

    if (navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: card.title, text: url });
      } catch {}
      return;
    }

    await navigator.clipboard.writeText(url);
    toast.success("This browser can not share pictures. The link was copied instead.");
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/60 p-4 print:hidden" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="photo-card-title"
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-md flex-col bg-paper"
      >
        <header className="flex items-center justify-between border-b border-line px-4 py-3">
          <h2 id="photo-card-title" className="font-serif text-lg font-bold text-ink">
            Photo card
          </h2>
          <button type="button" onClick={onClose} aria-label="Close" className="p-1 text-muted hover:text-ink">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </header>

        <div className="overflow-y-auto p-4">
          <canvas ref={canvasRef} className={`h-auto w-full bg-surface ${ready ? "" : "aspect-[27/29] animate-pulse motion-reduce:animate-none"}`} />
        </div>

        <footer className="flex flex-wrap items-center justify-end gap-2 border-t border-line px-4 py-3">
          <button type="button" onClick={download} disabled={!ready} className={buttonClass}>
            <Download className="h-4 w-4" aria-hidden="true" />
            Download
          </button>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(`${card.title} ${url}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass}
          >
            WhatsApp
          </a>
          <button type="button" onClick={share} disabled={!ready} className={buttonClass}>
            <Share2 className="h-4 w-4" aria-hidden="true" />
            Share
          </button>
        </footer>
      </div>
    </div>
  );
}
