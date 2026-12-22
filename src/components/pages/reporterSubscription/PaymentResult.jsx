import { CircleAlert, CircleCheck, CircleX, Clock } from "lucide-react";
import Link from "next/link";
import ReporterShell from "@/components/pages/reporter/ReporterShell";
import { requireReporter } from "@/lib/currentUser";
import { formatTaka } from "@/lib/earnings";
import { formatDay } from "@/lib/formatDate";
import { paymentState } from "@/lib/subscription/billing";
import { planName } from "@/lib/subscription/plans";
import { getPaymentWithUser } from "@/lib/subscription/subscriptionData";

const RESULTS = {
  PAID: { icon: CircleCheck, tone: "text-ok", title: "Payment received. Welcome aboard!" },
  PENDING: { icon: Clock, tone: "text-warn", title: "We are waiting for the bank" },
  NOT_FINISHED: { icon: CircleAlert, tone: "text-warn", title: "This payment was not finished" },
  FAILED: { icon: CircleX, tone: "text-brand", title: "The payment did not go through" },
  CANCELLED: { icon: CircleX, tone: "text-muted", title: "You cancelled the payment" },
};

function message(payment, state) {
  if (state === "PAID") return `Your ${planName(payment.plan).toLowerCase()} plan is active until ${formatDay(payment.periodEnd)}. The AI tools and your assistant are ready on every page.`;
  if (state === "PENDING") return "This can take a minute. Refresh this page soon. You will not be charged twice.";
  if (state === "CANCELLED") return "No money was taken. You can choose a plan again whenever you like.";
  return payment.failReason || "No money was taken. Please try again or use another payment method.";
}

export default async function PaymentResult({ paymentId }) {
  const user = await requireReporter();
  const payment = paymentId ? await getPaymentWithUser(paymentId) : null;
  const found = payment && payment.userId === user.id;
  const state = found ? paymentState(payment) : "NOT_FINISHED";
  const result = RESULTS[state];
  const Icon = result.icon;

  return (
    <ReporterShell title="Payment" href="/reporter/subscription/result" parent={{ label: "Subscription", href: "/reporter/subscription" }}>
      <div className="mx-auto max-w-xl rounded-2xl border border-line p-6 text-center sm:p-10">
        <Icon className={`mx-auto h-14 w-14 ${result.tone}`} strokeWidth={1.5} aria-hidden="true" />
        <h2 className="mt-4 text-2xl font-semibold text-ink">{found ? result.title : "We could not find this payment"}</h2>
        <p className="mt-2 text-sm leading-6 text-muted">{found ? message(payment, state) : "Open your billing page to see every payment you made."}</p>

        {found && (
          <dl className="mx-auto mt-6 grid max-w-sm grid-cols-2 gap-y-2 rounded-xl bg-desk p-4 text-left text-sm">
            <dt className="text-muted">Plan</dt>
            <dd className="text-right font-semibold text-ink">{planName(payment.plan)}</dd>
            <dt className="text-muted">Amount</dt>
            <dd className="text-right font-semibold tabular-nums text-ink">{formatTaka(payment.amount)}</dd>
            <dt className="text-muted">Transaction</dt>
            <dd className="truncate text-right font-mono text-xs leading-5 text-ink">{payment.tranId}</dd>
          </dl>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {state === "PAID" ? (
            <>
              <Link href="/reporter/articles/new" className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-paper hover:bg-primary-dark">
                Write with AI
              </Link>
              <Link href={`/reporter/billing/${payment.id}`} className="rounded-lg border border-line px-5 py-2.5 text-sm font-semibold text-ink hover:bg-desk">
                See invoice
              </Link>
            </>
          ) : (
            <>
              <Link href="/reporter/subscription" className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-paper hover:bg-primary-dark">
                Back to plans
              </Link>
              <Link href="/reporter/billing" className="rounded-lg border border-line px-5 py-2.5 text-sm font-semibold text-ink hover:bg-desk">
                Billing
              </Link>
            </>
          )}
        </div>
      </div>
    </ReporterShell>
  );
}
