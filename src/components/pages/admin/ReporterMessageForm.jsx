"use client";

import { sendReporterMessage } from "@/actions/admin/earningActions";
import FormField from "@/components/common/FormField";
import { useActionForm } from "@/lib/forms/useActionForm";
import * as check from "@/lib/forms/rules";

const rules = {
  subject: check.text({ label: "a subject", min: 3, max: 100 }),
  body: check.text({ label: "your message", min: 10, max: 2000 }),
};

export default function ReporterMessageForm({ reporterId, firstName, due, mailReady }) {
  const { errors, pending, fieldProps, onSubmit } = useActionForm({
    action: sendReporterMessage,
    prefix: "rmessage",
    rules,
    initialValues: {
      subject: "About your payment",
      body: `Hello ${firstName},\n\n${due > 0 ? `You have ${due} taka waiting to be paid. ` : ""}Please reply to this message with the bKash number or bank details where we should send your payment.\n\nThank you.`,
    },
    resetOnSuccess: false,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <input type="hidden" name="reporterId" value={reporterId} />

      {errors.form && (
        <p role="alert" className="border border-brand px-3 py-2 text-sm text-brand">
          {errors.form}
        </p>
      )}

      <FormField id="rmessage-subject" label="Subject" error={errors.subject}>
        <input type="text" {...fieldProps("subject")} />
      </FormField>

      <FormField id="rmessage-body" label="Message" error={errors.body}>
        <textarea rows={7} {...fieldProps("body")} />
      </FormField>

      <button
        type="submit"
        disabled={pending}
        className="bg-brand px-6 py-2.5 text-sm font-semibold text-paper hover:bg-brand-dark disabled:opacity-60"
      >
        {pending ? "Sending..." : "Send message"}
      </button>
      <p className="text-xs text-muted">
        {mailReady
          ? "The reporter gets this by email. Replies come to your email address. It is also saved in their Messages page."
          : "Email is not set up on this server, so the reporter will read this in their Messages page. Their email replies come to your address once SMTP is set up."}
      </p>
    </form>
  );
}
