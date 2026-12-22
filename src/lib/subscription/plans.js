export const PLAN_IDS = ["MONTHLY", "YEARLY"];

export const DEFAULT_PRICES = { monthlyPrice: 350, yearlyMonthlyPrice: 320 };

export const MIN_CHARGE = 10;
export const RENEW_WINDOW_DAYS = 7;
export const RANKING_DAYS = 7;

export const SUBSCRIPTION_FEATURES = [
  { title: "AI writing tools", text: "Write the summary, full story and search title from your headline.", icon: "Sparkles" },
  { title: "Personal assistant", text: "A chat assistant that knows your stories, reviews and earnings.", icon: "Bot" },
  { title: "Draft helper", text: "Ask the AI to shorten, fix or change any line before you send.", icon: "PenLine" },
  { title: "Top of the news feed", text: "Your new stories are shown first in the news feed and section pages.", icon: "TrendingUp" },
  { title: "Fast monetization", text: "Editors see your profile first when they choose who to monetize.", icon: "Zap" },
];

export const CANCEL_NOTE =
  "A subscription cannot be cancelled in the middle of a month or year. It stays active until the end of the cycle you paid for. Turn off auto renew if you do not want the next cycle.";

export function planName(plan) {
  return plan === "YEARLY" ? "Yearly" : "Monthly";
}

export function planPrices(settings) {
  const monthly = settings.monthlyPrice;
  const yearly = settings.yearlyMonthlyPrice * 12;
  return {
    MONTHLY: { plan: "MONTHLY", price: monthly, perMonth: monthly, saving: 0 },
    YEARLY: { plan: "YEARLY", price: yearly, perMonth: settings.yearlyMonthlyPrice, saving: monthly * 12 - yearly },
  };
}

export function discountAppliesTo(discount, plan) {
  return discount.plan === "ALL" || discount.plan === plan;
}

export function discountValue(discount, price) {
  if (!discount) return 0;
  const raw = discount.kind === "PERCENT" ? Math.round((price * discount.amount) / 100) : discount.amount;
  return Math.max(0, Math.min(raw, price - MIN_CHARGE));
}

export function discountLabel(discount) {
  if (!discount) return "";
  return discount.kind === "PERCENT" ? `${discount.amount}% off` : `${discount.amount.toLocaleString("en-US")} taka off`;
}

export function priceWithDiscount(price, discount) {
  const off = discountValue(discount, price);
  return { listPrice: price, discountAmount: off, amount: price - off };
}

export function addCycle(startIso, plan) {
  const date = new Date(startIso);
  if (plan === "YEARLY") date.setUTCFullYear(date.getUTCFullYear() + 1);
  else date.setUTCMonth(date.getUTCMonth() + 1);
  return date.toISOString();
}

export function daysBetween(fromIso, toIso) {
  return Math.ceil((new Date(toIso).getTime() - new Date(fromIso).getTime()) / (24 * 60 * 60 * 1000));
}
