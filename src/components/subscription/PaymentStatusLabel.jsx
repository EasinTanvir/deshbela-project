import { PAYMENT_STATUS, paymentState } from "@/lib/subscription/billing";

const COLOURS = {
  PAID: "bg-ok/10 text-ok",
  PENDING: "bg-warn/10 text-warn",
  NOT_FINISHED: "bg-desk text-muted",
  FAILED: "bg-brand-soft text-brand",
  CANCELLED: "bg-desk text-muted",
};

export default function PaymentStatusLabel({ payment }) {
  const state = paymentState(payment);
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${COLOURS[state]}`}>
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
      {PAYMENT_STATUS[state]}
    </span>
  );
}
