"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { reviewArticle } from "@/actions/admin/reviewActions";
import FormField from "@/components/common/FormField";

const fieldClass = "w-full border bg-paper px-3 py-2 text-base text-ink outline-none focus:border-ink";

const decisions = [
  { value: "APPROVED", label: "Approve", hint: "The article is ready to go out." },
  { value: "REJECTED", label: "Send back", hint: "The reporter must change it and send it again." },
];

export default function ReviewForm({ articleId }) {
  const router = useRouter();
  const [state, setState] = useState({
    status: "idle",
    errors: {},
    values: { decision: "", comment: "", publishMode: "now", scheduledAt: "" },
  });
  const [pending, setPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setPending(true);
    try {
      const result = await reviewArticle(new FormData(event.currentTarget, event.nativeEvent.submitter));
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
  const { errors, values } = state;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <input type="hidden" name="articleId" value={articleId} />

      {Object.keys(errors).length > 0 && (
        <p role="alert" className="border border-brand px-3 py-2 text-sm text-brand">
          {errors.form || "Please fix the marked fields below."}
        </p>
      )}

      <fieldset aria-describedby={errors.decision ? "review-decision-error" : undefined}>
        <legend className="mb-2 text-sm font-semibold text-ink">Decision</legend>
        <ul className="grid gap-3 sm:grid-cols-2">
          {decisions.map((decision) => (
            <li key={decision.value}>
              <label className="block h-full cursor-pointer border border-line p-3 has-[:checked]:border-2 has-[:checked]:border-ink">
                <span className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <input
                    type="radio"
                    name="decision"
                    value={decision.value}
                    defaultChecked={values.decision === decision.value}
                    className="h-4 w-4 accent-brand"
                  />
                  {decision.label}
                </span>
                <span className="mt-1 block text-xs text-muted">{decision.hint}</span>
              </label>
            </li>
          ))}
        </ul>
        {errors.decision && (
          <p id="review-decision-error" className="mt-1 text-sm text-brand">
            {errors.decision}
          </p>
        )}
      </fieldset>

      <FormField id="review-comment" label="Feedback for the reporter" error={errors.comment}>
        <textarea
          id="review-comment"
          name="comment"
          rows={4}
          defaultValue={values.comment}
          aria-invalid={errors.comment ? true : undefined}
          aria-describedby={errors.comment ? "review-comment-error" : "review-comment-hint"}
          className={`${fieldClass} ${errors.comment ? "border-brand" : "border-line"}`}
        />
        <p id="review-comment-hint" className="mt-1 text-xs text-muted">
          Needed when you send the article back. Optional when you approve it.
        </p>
      </FormField>

      <fieldset className="border-t border-line pt-5">
        <legend className="mb-2 text-sm font-semibold text-ink">If approved</legend>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">
          <label className="flex items-center gap-2 text-sm text-ink">
            <input
              type="radio"
              name="publishMode"
              value="now"
              defaultChecked={values.publishMode === "now"}
              className="h-4 w-4 accent-brand"
            />
            Publish now
          </label>
          <label className="flex items-center gap-2 text-sm text-ink">
            <input
              type="radio"
              name="publishMode"
              value="schedule"
              defaultChecked={values.publishMode === "schedule"}
              className="h-4 w-4 accent-brand"
            />
            Schedule for later
          </label>
        </div>
        <div className="mt-4 max-w-xs">
          <FormField id="review-scheduledAt" label="Publish on (Dhaka time)" error={errors.scheduledAt}>
            <input
              type="datetime-local"
              id="review-scheduledAt"
              name="scheduledAt"
              defaultValue={values.scheduledAt}
              aria-invalid={errors.scheduledAt ? true : undefined}
              aria-describedby={errors.scheduledAt ? "review-scheduledAt-error" : undefined}
              className={`${fieldClass} ${errors.scheduledAt ? "border-brand" : "border-line"}`}
            />
          </FormField>
        </div>
      </fieldset>

      <button
        type="submit"
        disabled={pending}
        className="bg-brand px-6 py-2.5 text-sm font-semibold text-paper hover:bg-brand-dark disabled:opacity-60"
      >
        {pending ? "Saving..." : "Save decision"}
      </button>
    </form>
  );
}
