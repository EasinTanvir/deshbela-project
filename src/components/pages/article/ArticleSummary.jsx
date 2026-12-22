"use client";

import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";
import { summariseArticle } from "@/actions/user/summaryActions";

export default function ArticleSummary({ articleId, isLoggedIn }) {
  const [summary, setSummary] = useState("");
  const [pending, setPending] = useState(false);

  async function handleClick() {
    const formData = new FormData();
    formData.set("articleId", articleId);
    setPending(true);
    try {
      const result = await summariseArticle(formData);
      if (result.status === "error") {
        toast.error(result.message);
        return;
      }
      setSummary(result.summary);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <section aria-label="Story summary" className="my-6 border-l-2 border-ink bg-surface px-4 py-4">
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-ink">Short on time?</p>
      {isLoggedIn ? (
        <button
          type="button"
          onClick={handleClick}
          disabled={pending}
          className="border border-ink bg-paper px-4 py-2 text-sm font-semibold text-ink hover:bg-ink hover:text-paper disabled:opacity-60"
        >
          {pending ? "Writing the summary..." : summary ? "Write the summary again" : "Summary of this story"}
        </button>
      ) : (
        <p className="text-base text-ink">
          <Link href="/login" className="font-semibold text-brand underline underline-offset-2">
            Log in
          </Link>{" "}
          to get a short summary of this story.
        </p>
      )}
      {summary && (
        <div className="mt-4" role="status">
          <h2 className="font-serif text-lg font-bold text-ink">In short</h2>
          <p className="mt-1 font-body text-lg leading-relaxed text-ink">{summary}</p>
        </div>
      )}
    </section>
  );
}
