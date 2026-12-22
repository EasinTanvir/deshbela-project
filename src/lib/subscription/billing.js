const STALE_PENDING = 60 * 60 * 1000;

export const PAYMENT_STATUS = {
  PAID: "Paid",
  PENDING: "Waiting for the bank",
  NOT_FINISHED: "Not finished",
  FAILED: "Failed",
  CANCELLED: "Cancelled",
};

export function invoiceNumber(payment) {
  return `INV-${String(payment.id).replace("subpay-", "").padStart(5, "0")}`;
}

export function paymentState(payment) {
  if (payment.status !== "PENDING") return payment.status;
  return Date.now() - new Date(payment.createdAt).getTime() > STALE_PENDING ? "NOT_FINISHED" : "PENDING";
}
