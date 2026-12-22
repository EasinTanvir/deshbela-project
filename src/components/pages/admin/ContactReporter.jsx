"use client";

import { useState } from "react";
import { emailReporter } from "@/actions/admin/earningActions";
import FormField from "@/components/common/FormField";
import { useActionForm } from "@/lib/forms/useActionForm";
import * as check from "@/lib/forms/rules";

const rules = {
  subject: check.text({ label: "a subject", min: 3, max: 100 }),
  body: check.text({ label: "your message", min: 10, max: 2000 }),
};

export default function ContactReporter({ reporterId, firstName }) {
  const [open, setOpen] = useState(false);
  const { errors, pending, fieldProps, onSubmit } = useActionForm({
    action: emailReporter,
    prefix: "contact",
    rules,
    initialValues: { subject: "", body: `Hello ${firstName},\n\n` },
    resetOnSuccess: true,
  });

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="bg-ink px-5 py-2 text-sm font-semibold text-paper hover:bg-ink/80"
      >
        {open ? "Close" : "Contact"}
      </button>

      {open && (
        <form onSubmit={onSubmit} noValidate className="mt-4 max-w-2xl space-y-4 border border-line bg-surface p-4">
          <input type="hidden" name="reporterId" value={reporterId} />

          {errors.form && (
            <p role="alert" className="border border-brand px-3 py-2 text-sm text-brand">
              {errors.form}
            </p>
          )}

          <FormField id="contact-subject" label="Subject" error={errors.subject}>
            <input type="text" {...fieldProps("subject")} />
          </FormField>

          <FormField id="contact-body" label="Message" error={errors.body}>
            <textarea rows={7} {...fieldProps("body")} />
          </FormField>

          <button
            type="submit"
            disabled={pending}
            className="rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-paper hover:bg-primary-dark disabled:opacity-60"
          >
            {pending ? "Sending..." : "Send email"}
          </button>
          <p className="text-xs text-muted">The reporter gets this by email and can reply to you directly.</p>
        </form>
      )}
    </div>
  );
}
