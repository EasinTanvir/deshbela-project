export function earningFor(views, payAmount, payViews) {
  if (!payAmount || payAmount <= 0) return 0;
  return Math.round((views / (payViews || 1000)) * payAmount * 100) / 100;
}

export function formatTaka(amount) {
  return `${amount.toLocaleString("en-US")} taka`;
}

export function isPaidReporter(payRate) {
  return payRate.payAmount > 0;
}
