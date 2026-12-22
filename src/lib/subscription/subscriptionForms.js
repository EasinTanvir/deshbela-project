import { dhakaInputToIso } from "@/lib/dhakaTime";

const KINDS = ["FLAT", "PERCENT"];
const PLANS = ["ALL", "MONTHLY", "YEARLY"];

function wholeNumber(value) {
  const text = String(value ?? "").trim();
  return /^\d+$/.test(text) ? Number(text) : NaN;
}

export function readPriceForm(formData) {
  return {
    monthlyPrice: wholeNumber(formData.get("monthlyPrice")),
    yearlyMonthlyPrice: wholeNumber(formData.get("yearlyMonthlyPrice")),
  };
}

export function checkPrices(values) {
  const errors = {};
  if (!(values.monthlyPrice >= 10 && values.monthlyPrice <= 100000)) errors.monthlyPrice = "Write a whole number between 10 and 100,000.";
  if (!(values.yearlyMonthlyPrice >= 10)) errors.yearlyMonthlyPrice = "Write a whole number of at least 10.";
  else if (values.yearlyMonthlyPrice > values.monthlyPrice) errors.yearlyMonthlyPrice = "The yearly plan should not cost more per month than the monthly plan.";
  return errors;
}

export function readDiscountForm(formData) {
  return {
    title: String(formData.get("title") || "").trim(),
    kind: String(formData.get("kind") || ""),
    amount: wholeNumber(formData.get("amount")),
    plan: String(formData.get("plan") || "ALL"),
    startsAt: dhakaInputToIso(String(formData.get("startsAt") || "")),
    endsAt: dhakaInputToIso(String(formData.get("endsAt") || "")),
  };
}

export function checkDiscount(values) {
  const errors = {};
  if (values.title.length < 3 || values.title.length > 60) errors.title = "Write a name between 3 and 60 letters.";
  if (!KINDS.includes(values.kind)) errors.kind = "Choose flat or percentage.";
  if (values.kind === "PERCENT" && !(values.amount >= 1 && values.amount <= 90)) errors.amount = "A percentage must be between 1 and 90.";
  if (values.kind === "FLAT" && !(values.amount >= 1 && values.amount <= 50000)) errors.amount = "Write a whole amount in taka, at least 1.";
  if (!PLANS.includes(values.plan)) errors.plan = "Choose which plan gets the discount.";
  if (!values.startsAt) errors.startsAt = "Choose when the offer starts.";
  if (!values.endsAt) errors.endsAt = "Choose when the offer ends.";
  else if (values.startsAt && new Date(values.endsAt) <= new Date(values.startsAt)) errors.endsAt = "The end must be after the start.";
  return errors;
}
