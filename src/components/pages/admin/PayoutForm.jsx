"use client";

import { recordPayout } from "@/actions/admin/earningActions";
import FormField from "@/components/common/FormField";
import { useActionForm } from "@/lib/forms/useActionForm";
import * as check from "@/lib/forms/rules";

export default function PayoutForm({ reporterId, due }) {
  const rules = {
    amount: check.number({ min: 1, max: due, message: `Please write an amount from 1 to ${due} taka.` }),
    note: check.text({ label: "a note", max: 200, required: false }),
  };
  const { errors, pending, fieldProps, onSubmit } = useActionForm({
    action: recordPayout,
    prefix: "payout",
    rules,
    initialValues: { amount: due > 0 ? String(due) : "", note: "" },
  });

  if (due <= 0) {
    return <p className="text-sm text-muted">Nothing is due now. Payments can be recorded after the reporter earns more.</p>;
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <input type="hidden" name="reporterId" value={reporterId} />

      {errors.form && (
        <p role="alert" className="border border-brand px-3 py-2 text-sm text-brand">
          {errors.form}
        </p>
      )}

      <FormField id="payout-amount" label="Amount paid (taka)" error={errors.amount}>
        <input type="text" inputMode="decimal" {...fieldProps("amount")} />
      </FormField>

      <FormField id="payout-note" label="Note (optional)" error={errors.note}>
        <input type="text" {...fieldProps("note")} />
        <p className="mt-1 text-xs text-muted">For example the bKash number or the bank transfer reference.</p>
      </FormField>

      <button
        type="submit"
        disabled={pending}
        className="bg-brand px-6 py-2.5 text-sm font-semibold text-paper hover:bg-brand-dark disabled:opacity-60"
      >
        {pending ? "Saving..." : "Record payment"}
      </button>
    </form>
  );
}
