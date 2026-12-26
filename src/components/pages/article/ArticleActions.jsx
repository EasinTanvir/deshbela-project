"use client";

import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";
import { reactToArticle } from "@/actions/user/reactionActions";
import ReactionIcon from "@/components/pages/article/ReactionIcon";

export default function ArticleActions({ articleId, reactions, isLoggedIn, userReaction }) {
  const [counts, setCounts] = useState(reactions);
  const [chosen, setChosen] = useState(userReaction);
  const [busy, setBusy] = useState(false);
  const [showLoginNote, setShowLoginNote] = useState(false);

  async function handleReact(type) {
    if (!isLoggedIn) {
      setShowLoginNote(true);
      return;
    }

    const formData = new FormData();
    formData.append("articleId", articleId);
    formData.append("type", type);

    setBusy(true);
    try {
      const result = await reactToArticle(formData);
      if (result.status === "error") {
        toast.error(result.message);
        return;
      }

      setCounts((current) =>
        current.map((item) => {
          let count = item.count;
          if (item.type === chosen) count -= 1;
          if (item.type === result.reaction) count += 1;
          return { ...item, count };
        }),
      );
      setChosen(result.reaction);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-6 border-y border-line py-4">
      <p className="text-sm font-semibold text-ink">What do you think about this news?</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {counts.map((reaction) => (
          <button
            key={reaction.type}
            type="button"
            disabled={busy}
            aria-pressed={chosen === reaction.type}
            onClick={() => handleReact(reaction.type)}
            className={`flex items-center gap-1.5 border px-3 py-1.5 text-sm text-ink hover:border-ink disabled:opacity-60 ${
              chosen === reaction.type ? "border-ink bg-surface font-semibold" : "border-line"
            }`}
          >
            <ReactionIcon type={reaction.type} />
            {reaction.label} <span className="ml-1 text-muted">{reaction.count}</span>
          </button>
        ))}
      </div>
      {showLoginNote && (
        <p role="status" className="mt-3 text-sm text-muted">
          <Link href="/login" className="font-semibold text-brand hover:underline">
            Log in
          </Link>{" "}
          to react to news.
        </p>
      )}
    </div>
  );
}
