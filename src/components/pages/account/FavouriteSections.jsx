"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { saveFavouriteCategories } from "@/actions/user/favouriteSectionActions";

export default function FavouriteSections({ categories, selectedIds }) {
  const router = useRouter();
  const [state, setState] = useState({ status: "idle", message: "" });
  const [pending, setPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setPending(true);
    try {
      const result = await saveFavouriteCategories(new FormData(event.currentTarget, event.nativeEvent.submitter));
      setState((current) => ({ ...current, ...result, errors: result.errors || {} }));
      if (result.status === "error") {
        toast.error(result.message || "Please check the form and try again.");
        return;
      }
      toast.success(result.message || "Saved.");
      if (result.redirectTo) router.push(result.redirectTo);
      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="border border-line p-4">
      <fieldset>
        <legend className="font-semibold text-ink">Choose the sections you like</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {categories.map((category) => (
            <label
              key={category.id}
              className="flex cursor-pointer items-center gap-2 border border-line px-3 py-1.5 text-sm text-ink has-[:checked]:border-ink has-[:checked]:bg-surface"
            >
              <input
                type="checkbox"
                name="categories"
                value={category.id}
                defaultChecked={selectedIds.includes(category.id)}
                className="accent-primary"
              />
              {category.name}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-4 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-paper hover:bg-primary-dark disabled:opacity-60"
        >
          {pending ? "Saving..." : "Update my feed"}
        </button>
        {state.message && (
          <p role="status" className={`text-sm ${state.status === "error" ? "text-brand" : "text-muted"}`}>
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}
