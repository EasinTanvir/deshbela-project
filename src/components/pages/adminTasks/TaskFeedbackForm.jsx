"use client";

import { giveTaskFeedback } from "@/actions/admin/taskActions";
import FormField from "@/components/common/FormField";
import { useActionForm } from "@/lib/forms/useActionForm";
import * as check from "@/lib/forms/rules";

const rules = { feedback: check.text({ label: "your feedback", min: 3, max: 1000 }) };

export default function TaskFeedbackForm({ task }) {
  const { errors, pending, fieldProps, onSubmit } = useActionForm({
    action: giveTaskFeedback,
    prefix: `feedback-${task.id}`,
    rules,
    initialValues: { feedback: task.feedback },
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-3">
      <input type="hidden" name="taskId" value={task.id} />

      {errors.form && (
        <p role="alert" className="rounded-lg border border-brand px-3 py-2 text-sm text-brand">
          {errors.form}
        </p>
      )}

      <FormField id={`feedback-${task.id}-feedback`} label={task.feedback ? "Change your feedback" : "Feedback for the editor"} error={errors.feedback}>
        <textarea rows={3} placeholder="Example: Good work. Next time please finish before the deadline." {...fieldProps("feedback")} />
      </FormField>

      <button type="submit" disabled={pending} className="rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-paper hover:bg-primary-dark disabled:opacity-60">
        {pending ? "Saving..." : "Save feedback"}
      </button>
    </form>
  );
}
