"use client";

import { recordPayout } from "@/actions/admin/earningActions";
import FormField from "@/components/common/FormField";
import SubmitButton from "@/components/dashboard/SubmitButton";
import { formatTaka } from "@/lib/earnings";
import { useActionForm } from "@/lib/forms/useActionForm";
import * as check from "@/lib/forms/rules";

export default function PayoutForm({ reporterId, due, unpaidViews }) {
  const rules = {
    note: check.text({ label: "a note", max: 200, required: false }),
  };
  const { errors, pending, fieldProps, onSubmit } = useActionForm({
    action: recordPayout,
    prefix: "payout",
    rules,
    initialValues: { note: "" },
  });

  if (due <= 0) {
    return <p className="text-sm text-muted">Nothing is due now. Payments can be recorded after the reporter earns more.</p>;
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <input type="hidden" name="reporterId" value={reporterId} />

      {errors.form && (
        <p role="alert" className="rounded-lg border border-brand bg-brand-soft px-3 py-2 text-sm text-brand">
          {errors.form}
        </p>
      )}

      <div className="rounded-lg border border-line bg-desk px-4 py-3">
        <p className="text-sm text-muted">Amount to pay</p>
        <p className="text-2xl font-bold tabular-nums text-ink">{formatTaka(due)}</p>
        <p className="text-xs text-muted">For {unpaidViews.toLocaleString("en-US")} new views since the last payment. These views will not be paid again.</p>
      </div>

      <FormField id="payout-note" label="Note (optional)" error={errors.note}>
        <input type="text" {...fieldProps("note")} />
        <p className="mt-1 text-xs text-muted">For example the bKash number or the bank transfer reference.</p>
      </FormField>

      <SubmitButton pending={pending}>Record payment</SubmitButton>
    </form>
  );
}
