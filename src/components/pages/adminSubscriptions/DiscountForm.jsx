"use client";

import Link from "next/link";
import { saveDiscountForm } from "@/actions/admin/discountActions";
import FormField from "@/components/common/FormField";
import SubmitButton from "@/components/dashboard/SubmitButton";
import { useActionForm } from "@/lib/forms/useActionForm";
import * as check from "@/lib/forms/rules";
import { discountValue, planPrices } from "@/lib/subscription/plans";

const rules = {
  title: check.text({ label: "a name for the offer", min: 3, max: 60 }),
  kind: check.choice("Choose flat or percentage."),
  amount: check.number({ min: 1, max: 50000, whole: true, message: "Write a whole number, at least 1." }),
  startsAt: check.choice("Choose when the offer starts."),
  endsAt: check.choice("Choose when the offer ends."),
};

const KINDS = [
  { value: "PERCENT", label: "Percentage", hint: "For example 20% off" },
  { value: "FLAT", label: "Flat amount", hint: "For example 100 taka off" },
];

export default function DiscountForm({ discount, initialValues, settings }) {
  const { errors, pending, fieldProps, onSubmit, form } = useActionForm({ action: saveDiscountForm, prefix: "discount", rules, initialValues });
  const kind = form.watch("kind") ?? initialValues.kind;
  const amount = Number(form.watch("amount") ?? initialValues.amount) || 0;
  const plan = form.watch("plan") ?? initialValues.plan;
  const preview = Object.values(planPrices(settings)).filter((item) => plan === "ALL" || plan === item.plan);

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {discount && <input type="hidden" name="discountId" value={discount.id} />}

      <FormField id="discount-title" label="Offer name" error={errors.title}>
        <input type="text" placeholder="Eid offer" {...fieldProps("title")} />
      </FormField>

      <fieldset>
        <legend className="mb-1 block text-sm font-semibold text-ink">Discount type</legend>
        <div className="grid grid-cols-2 gap-2">
          {KINDS.map((item) => (
            <label
              key={item.value}
              className={`cursor-pointer rounded-lg border px-3 py-2.5 text-sm ${kind === item.value ? "border-primary bg-primary-soft" : "border-line hover:bg-desk"}`}
            >
              <input type="radio" value={item.value} {...fieldProps("kind", { plain: true })} className="sr-only" defaultChecked={initialValues.kind === item.value} />
              <span className="block font-semibold text-ink">{item.label}</span>
              <span className="block text-xs text-muted">{item.hint}</span>
            </label>
          ))}
        </div>
        {errors.kind && <p className="mt-1 text-sm text-brand">{errors.kind}</p>}
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="discount-amount" label={kind === "FLAT" ? "Amount (taka)" : "Amount (%)"} error={errors.amount}>
          <input type="text" inputMode="numeric" {...fieldProps("amount")} />
        </FormField>
        <FormField id="discount-plan" label="Plan" error={errors.plan}>
          <select {...fieldProps("plan")}>
            <option value="ALL">Both plans</option>
            <option value="MONTHLY">Monthly only</option>
            <option value="YEARLY">Yearly only</option>
          </select>
        </FormField>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
        <FormField id="discount-startsAt" label="Starts" error={errors.startsAt}>
          <input type="datetime-local" {...fieldProps("startsAt")} />
        </FormField>
        <FormField id="discount-endsAt" label="Ends" error={errors.endsAt}>
          <input type="datetime-local" {...fieldProps("endsAt")} />
        </FormField>
      </div>

      {amount > 0 && (
        <div className="rounded-lg border border-dashed border-ok/50 bg-ok/5 px-3 py-2 text-xs text-ink">
          <p className="font-semibold text-ok">Reporters will pay</p>
          <ul className="mt-1 space-y-0.5">
            {preview.map((item) => {
              const off = discountValue({ kind, amount }, item.price);
              return (
                <li key={item.plan}>
                  {item.plan === "YEARLY" ? "Yearly" : "Monthly"}: <span className="text-muted line-through">{item.price.toLocaleString("en-US")}</span>{" "}
                  <span className="font-semibold">{(item.price - off).toLocaleString("en-US")} taka</span>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <SubmitButton pending={pending}>{discount ? "Save changes" : "Add discount"}</SubmitButton>
        {discount && (
          <Link href="/admin/subscription-discounts" className="text-sm text-muted hover:underline">
            Cancel editing
          </Link>
        )}
      </div>
    </form>
  );
}
