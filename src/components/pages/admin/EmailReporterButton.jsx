"use client";

import { Mail } from "lucide-react";
import { useState } from "react";
import { emailReporterUser } from "@/actions/admin/userEmailActions";
import FormField from "@/components/common/FormField";
import Modal from "@/components/common/Modal";
import { useActionForm } from "@/lib/forms/useActionForm";
import * as check from "@/lib/forms/rules";

const rules = {
  subject: check.text({ label: "a subject", min: 3, max: 100 }),
  body: check.text({ label: "your message", min: 10, max: 2000 }),
};

function EmailForm({ user, onDone }) {
  const firstName = user.name.split(" ")[0];
  const { errors, pending, fieldProps, onSubmit } = useActionForm({
    action: async (formData) => {
      const result = await emailReporterUser(formData);
      if (result.status === "success") onDone();
      return result;
    },
    prefix: `email-${user.id}`,
    rules,
    initialValues: { subject: "", body: `Hello ${firstName},\n\n` },
    refreshOnSuccess: false,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <input type="hidden" name="userId" value={user.id} />

      {errors.form && (
        <p role="alert" className="rounded-lg border border-brand px-3 py-2 text-sm text-brand">
          {errors.form}
        </p>
      )}

      <FormField id={`email-${user.id}-subject`} label="Subject" error={errors.subject}>
        <input type="text" {...fieldProps("subject")} />
      </FormField>

      <FormField id={`email-${user.id}-body`} label="Message" error={errors.body}>
        <textarea rows={8} {...fieldProps("body")} />
      </FormField>

      <div className="flex items-center justify-end gap-3 border-t border-line pt-4">
        <button type="button" onClick={onDone} className="rounded-lg px-4 py-2 text-sm font-semibold text-muted hover:bg-desk hover:text-ink">
          Cancel
        </button>
        <button type="submit" disabled={pending} className="rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-paper hover:bg-primary-dark disabled:opacity-60">
          {pending ? "Sending..." : "Send email"}
        </button>
      </div>
    </form>
  );
}

export default function EmailReporterButton({ user }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center justify-center gap-1.5 border border-line px-3 py-1.5 text-sm font-semibold text-ink hover:bg-surface"
      >
        <Mail className="h-4 w-4" aria-hidden="true" />
        Email
      </button>
      {open && (
        <Modal
          id={`email-${user.id}`}
          title={`Email ${user.name}`}
          description={`Goes to ${user.email}. The reporter can reply to you directly.`}
          onClose={() => setOpen(false)}
        >
          <EmailForm user={user} onDone={() => setOpen(false)} />
        </Modal>
      )}
    </>
  );
}
