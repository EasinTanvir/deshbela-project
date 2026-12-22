"use client";

import { useState } from "react";
import { reviewArticle } from "@/actions/admin/reviewActions";
import FormField from "@/components/common/FormField";
import { useActionForm } from "@/lib/forms/useActionForm";
import * as check from "@/lib/forms/rules";

const decisions = [
  { value: "APPROVED", label: "Approve", hint: "The article is ready to go out." },
  { value: "REJECTED", label: "Send back", hint: "The reporter must change it and send it again." },
];

const rules = {
  decision: check.choice("Please approve or reject the article."),
  comment: {
    validate: (value, values) => {
      const entry = (value || "").trim();
      if (entry.length > 1000) return "Please keep the feedback under 1000 letters.";
      return values.decision !== "REJECTED" || entry.length > 0 || "Please tell the reporter what to change.";
    },
  },
};

export default function ReviewForm({ articleId }) {
  const { values, errors, pending, fieldProps, onSubmit, form } = useActionForm({
    action: reviewArticle,
    prefix: "review",
    rules,
    initialValues: { decision: "", comment: "", publishMode: "now", scheduledAt: "" },
  });

  const [publishMode, setPublishMode] = useState(values.publishMode);
  const approving = form.watch("decision") === "APPROVED";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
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
                    value={decision.value}
                    defaultChecked={values.decision === decision.value}
                    {...fieldProps("decision", { bare: true })}
                    id={`review-decision-${decision.value}`}
                    className="h-4 w-4 accent-primary"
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
        <textarea rows={4} {...fieldProps("comment")} />
        <p id="review-comment-hint" className="mt-1 text-xs text-muted">
          Needed when you send the article back. Optional when you approve it.
        </p>
      </FormField>

      {approving && (
        <fieldset className="border-t border-line pt-5">
          <legend className="mb-2 text-sm font-semibold text-ink">Publishing</legend>
          <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">
            <label className="flex items-center gap-2 text-sm text-ink">
              <input
                type="radio"
                name="publishMode"
                value="now"
                checked={publishMode === "now"}
                onChange={() => setPublishMode("now")}
                className="h-4 w-4 accent-primary"
              />
              Publish now
            </label>
            <label className="flex items-center gap-2 text-sm text-ink">
              <input
                type="radio"
                name="publishMode"
                value="schedule"
                checked={publishMode === "schedule"}
                onChange={() => setPublishMode("schedule")}
                className="h-4 w-4 accent-primary"
              />
              Schedule for later
            </label>
          </div>
          {publishMode === "schedule" && (
            <div className="mt-4 max-w-xs">
              <FormField id="review-scheduledAt" label="Publish on (Dhaka time)" error={errors.scheduledAt}>
                <input type="datetime-local" {...fieldProps("scheduledAt")} />
              </FormField>
            </div>
          )}
        </fieldset>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-paper hover:bg-primary-dark disabled:opacity-60"
      >
        {pending ? "Saving..." : "Save decision"}
      </button>
    </form>
  );
}
