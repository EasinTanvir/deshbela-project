"use client";

import { useState } from "react";
import { finishTask } from "@/actions/admin/taskActions";
import FormField from "@/components/common/FormField";
import { useActionForm } from "@/lib/forms/useActionForm";
import * as check from "@/lib/forms/rules";

const rules = { note: check.text({ max: 1000, required: false }) };

export default function TaskChecklistForm({ task }) {
  const [done, setDone] = useState([]);
  const allDone = done.length === task.items.length;
  const { errors, pending, fieldProps, onSubmit } = useActionForm({ action: finishTask, prefix: `finish-${task.id}`, rules });

  function toggle(id) {
    setDone((current) => (current.includes(id) ? current.filter((value) => value !== id) : [...current, id]));
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <input type="hidden" name="taskId" value={task.id} />

      {errors.form && (
        <p role="alert" className="rounded-lg border border-brand px-3 py-2 text-sm text-brand">
          {errors.form}
        </p>
      )}

      <fieldset>
        <legend className="mb-2 text-sm font-semibold text-ink">
          Tick each point when it is done ({done.length} of {task.items.length})
        </legend>
        <ul className="space-y-2">
          {task.items.map((item) => (
            <li key={item.id}>
              <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-line px-3 py-2.5 text-sm text-ink hover:bg-desk has-checked:border-ok has-checked:bg-ok/5">
                <input
                  type="checkbox"
                  name="done"
                  value={item.id}
                  checked={done.includes(item.id)}
                  onChange={() => toggle(item.id)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-ok"
                />
                <span>{item.text}</span>
              </label>
            </li>
          ))}
        </ul>
      </fieldset>

      <FormField id={`finish-${task.id}-note`} label="Note for the admin (optional)" error={errors.note}>
        <textarea rows={3} {...fieldProps("note")} />
      </FormField>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={pending || !allDone}
          className="rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-paper hover:bg-primary-dark disabled:opacity-60"
        >
          {pending ? "Sending..." : "Send task"}
        </button>
        {!allDone && <p className="text-xs text-muted">Tick every point to send the task.</p>}
      </div>
    </form>
  );
}
