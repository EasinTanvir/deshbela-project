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
    <section aria-label="Story summary" className="my-5 border-y border-line py-4">
      {isLoggedIn ? (
        <button
          type="button"
          onClick={handleClick}
          disabled={pending}
          className="border border-ink px-4 py-2 text-sm font-semibold text-ink hover:bg-surface disabled:opacity-60"
        >
          {pending ? "Writing the summary..." : summary ? "Write the summary again" : "Summary of this story"}
        </button>
      ) : (
        <p className="border border-line bg-surface px-4 py-3 text-base text-ink">
          <Link href="/login" className="font-semibold text-brand hover:underline">
            Log in
          </Link>{" "}
          to get a short summary of this story.
        </p>
      )}
      {summary && (
        <div className="mt-4" role="status">
          <h2 className="font-serif text-lg font-bold text-ink">In short</h2>
          <p className="mt-1 text-base leading-relaxed text-ink">{summary}</p>
        </div>
      )}
    </section>
  );
}
