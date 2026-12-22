"use client";

import { savePrices } from "@/actions/admin/subscriptionSettingsActions";
import FormField from "@/components/common/FormField";
import SubmitButton from "@/components/dashboard/SubmitButton";
import { useActionForm } from "@/lib/forms/useActionForm";
import * as check from "@/lib/forms/rules";

const rules = {
  monthlyPrice: check.number({ min: 10, max: 100000, whole: true, message: "Write a whole number between 10 and 100,000." }),
  yearlyMonthlyPrice: check.number({ min: 10, max: 100000, whole: true, message: "Write a whole number of at least 10." }),
};

export default function PriceForm({ settings }) {
  const initialValues = { monthlyPrice: String(settings.monthlyPrice), yearlyMonthlyPrice: String(settings.yearlyMonthlyPrice) };
  const { errors, pending, fieldProps, onSubmit, form } = useActionForm({ action: savePrices, prefix: "price", rules, initialValues });
  const monthly = Number(form.watch("monthlyPrice") ?? initialValues.monthlyPrice) || 0;
  const yearlyMonthly = Number(form.watch("yearlyMonthlyPrice") ?? initialValues.yearlyMonthlyPrice) || 0;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="price-monthlyPrice" label="Monthly plan" error={errors.monthlyPrice}>
          <input type="text" inputMode="numeric" {...fieldProps("monthlyPrice")} />
        </FormField>
        <FormField id="price-yearlyMonthlyPrice" label="Yearly plan, per month" error={errors.yearlyMonthlyPrice}>
          <input type="text" inputMode="numeric" {...fieldProps("yearlyMonthlyPrice")} />
        </FormField>
      </div>
      <p className="rounded-lg bg-desk px-3 py-2 text-xs text-muted">
        Prices are in taka. The yearly plan costs <span className="font-semibold text-ink">{(yearlyMonthly * 12).toLocaleString("en-US")} taka</span> a year. Reporters save{" "}
        <span className="font-semibold text-ok">{Math.max(0, (monthly - yearlyMonthly) * 12).toLocaleString("en-US")} taka</span> compared with paying monthly.
      </p>
      <SubmitButton pending={pending}>Save prices</SubmitButton>
    </form>
  );
}
