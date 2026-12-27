"use client";

import { Plus, X } from "lucide-react";
import { useRef, useState } from "react";
import { saveTask } from "@/actions/admin/taskActions";
import FormField from "@/components/common/FormField";
import { fieldClass, useActionForm } from "@/lib/forms/useActionForm";
import * as check from "@/lib/forms/rules";
import { todayInDhaka } from "@/lib/taskForm";

const rules = {
  editorId: check.requiredChoice("Please choose an editor."),
  title: check.text({ label: "a title", min: 3, max: 120 }),
  description: check.text({ max: 2000, required: false }),
  deadline: check.requiredChoice("Please choose a deadline."),
};
const pointRule = check.text({ label: "this point", max: 300 });

export default function TaskForm({ task, editorId, editors = [], onDone }) {
  const prefix = task ? `task-${task.id}` : `new-task-${editorId || "any"}`;
  const nextNumber = useRef(1);
  const [points, setPoints] = useState(task ? task.items.map((item) => ({ id: item.id, text: item.text })) : [{ id: "new-0", text: "" }]);

  const { errors, pending, fieldProps, onSubmit, form } = useActionForm({
    action: async (formData) => {
      const result = await saveTask(formData);
      if (result.status === "success") onDone();
      return result;
    },
    prefix,
    rules,
    initialValues: task ? { title: task.title, description: task.description, deadline: task.deadline } : { editorId: editorId || "" },
  });

  function addPoint() {
    setPoints((current) => [...current, { id: `new-${nextNumber.current++}`, text: "" }]);
  }

  function removePoint(id) {
    form.unregister(`item_${id}`);
    setPoints((current) => current.filter((point) => point.id !== id));
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {task && <input type="hidden" name="taskId" value={task.id} />}
      {(task || editorId) && <input type="hidden" name="editorId" value={task ? task.editorId : editorId} />}

      {errors.form && (
        <p role="alert" className="rounded-lg border border-brand px-3 py-2 text-sm text-brand">
          {errors.form}
        </p>
      )}

      {!task && !editorId && (
        <FormField id={`${prefix}-editorId`} label="Editor" error={errors.editorId}>
          <select {...fieldProps("editorId")}>
            <option value="">Choose an editor</option>
            {editors.map((editor) => (
              <option key={editor.id} value={editor.id}>
                {editor.name}
              </option>
            ))}
          </select>
        </FormField>
      )}

      <FormField id={`${prefix}-title`} label="Title" error={errors.title}>
        <input type="text" {...fieldProps("title")} />
      </FormField>

      <FormField id={`${prefix}-description`} label="Description" error={errors.description}>
        <textarea rows={3} {...fieldProps("description")} />
      </FormField>

      <fieldset>
        <legend className="mb-1 text-sm font-semibold text-ink">Points to do</legend>
        <p className="mb-2 text-xs text-muted">The editor ticks each point when it is done.</p>
        <ol className="space-y-2">
          {points.map((point, index) => {
            const name = `item_${point.id}`;
            return (
              <li key={point.id}>
                <div className="flex items-center gap-2">
                  <span className="w-5 shrink-0 text-right text-sm text-muted">{index + 1}.</span>
                  <input
                    type="text"
                    aria-label={`Point ${index + 1}`}
                    {...fieldProps(name, { rule: pointRule, defaultValue: point.text })}
                  />
                  {points.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removePoint(point.id)}
                      aria-label={`Remove point ${index + 1}`}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-desk hover:text-brand"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
                {errors[name] && (
                  <p id={`${prefix}-${name}-error`} className="mt-1 pl-7 text-sm text-brand">
                    {errors[name]}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        {errors.items && <p className="mt-1 text-sm text-brand">{errors.items}</p>}
        <button type="button" onClick={addPoint} className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-sm font-semibold text-ink hover:bg-desk">
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add more
        </button>
      </fieldset>

      <FormField id={`${prefix}-deadline`} label="Deadline" error={errors.deadline}>
        <input type="date" min={task ? undefined : todayInDhaka()} {...fieldProps("deadline")} className={`${fieldClass} sm:max-w-56 ${errors.deadline ? "border-brand" : "border-line"}`} />
      </FormField>

      <div className="flex items-center justify-end gap-3 border-t border-line pt-4">
        <button type="button" onClick={onDone} className="rounded-lg px-4 py-2 text-sm font-semibold text-muted hover:bg-desk hover:text-ink">
          Cancel
        </button>
        <button type="submit" disabled={pending} className="rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-paper hover:bg-primary-dark disabled:opacity-60">
          {pending ? "Saving..." : task ? "Save task" : "Send task"}
        </button>
      </div>
    </form>
  );
}
