"use client";

import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";
import { removeSavedNews, saveNews } from "@/actions/user/savedNewsActions";

export default function BookmarkButton({ articleId, isLoggedIn, isSaved }) {
  const [saved, setSaved] = useState(isSaved);
  const [busy, setBusy] = useState(false);
  const [showLoginNote, setShowLoginNote] = useState(false);

  async function handleClick() {
    if (!isLoggedIn) {
      setShowLoginNote(true);
      return;
    }

    const formData = new FormData();
    formData.append("articleId", articleId);

    setBusy(true);
    try {
      const result = saved ? await removeSavedNews(formData) : await saveNews(formData);
      if (result.status === "error") {
        toast.error(result.message);
        return;
      }
      toast.success(result.message);
      setSaved(!saved);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={handleClick}
        disabled={busy}
        className="border border-ink px-2 py-1 text-xs font-semibold text-ink hover:bg-surface disabled:opacity-60"
      >
        {saved ? "Saved" : "Save article"}
      </button>
      {showLoginNote && (
        <p role="status" className="text-xs text-muted">
          <Link href="/login" className="font-semibold text-brand hover:underline">
            Log in
          </Link>{" "}
          to save articles.
        </p>
      )}
    </div>
  );
}
