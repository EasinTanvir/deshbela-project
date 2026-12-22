"use client";

import { useState } from "react";
import { addBreaking } from "@/actions/admin/breakingNewsActions";
import ActionButton from "@/components/common/ActionButton";

export default function AddBreakingForm({ candidates }) {
  const [articleId, setArticleId] = useState(candidates.length > 0 ? candidates[0].id : "");

  if (candidates.length === 0) {
    return <p className="text-sm text-muted">Every published article is already in breaking news.</p>;
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
      <div className="min-w-0 flex-1">
        <label htmlFor="breaking-article" className="mb-1 block text-sm font-semibold text-ink">
          Published article
        </label>
        <select
          id="breaking-article"
          value={articleId}
          onChange={(event) => setArticleId(event.target.value)}
          className="w-full border border-line bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-ink"
        >
          {candidates.map((article) => (
            <option key={article.id} value={article.id}>
              {article.title}
            </option>
          ))}
        </select>
      </div>
      <ActionButton
        action={addBreaking}
        fields={{ articleId }}
        className="rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-paper hover:bg-primary-dark"
      >
        Add to the end
      </ActionButton>
    </div>
  );
}
