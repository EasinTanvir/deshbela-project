import Link from "next/link";
import StatCard from "@/components/common/StatCard";
import CancelNote from "@/components/subscription/CancelNote";
import PaymentHistory from "@/components/pages/reporterSubscription/PaymentHistory";
import ReporterShell from "@/components/pages/reporter/ReporterShell";
import { requireReporter } from "@/lib/currentUser";
import { formatTaka } from "@/lib/earnings";
import { formatDay } from "@/lib/formatDate";
import { planName } from "@/lib/subscription/plans";
import { getPaymentsFor, getSubscription } from "@/lib/subscription/subscriptionData";

export default async function ReporterBilling() {
  const user = await requireReporter();
  const [subscription, payments] = await Promise.all([getSubscription(user.id), getPaymentsFor(user.id)]);
  const active = Boolean(subscription && subscription.isActive);
  const totalPaid = payments.filter((payment) => payment.status === "PAID").reduce((total, payment) => total + payment.amount, 0);

  return (
    <ReporterShell title="Billing" href="/reporter/billing">
      <div className="space-y-8">
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard label="Current plan" value={active ? planName(subscription.plan) : "None"} note={active ? `Since ${formatDay(subscription.startsAt)}` : "You are a regular reporter"} />
          <StatCard
            label={active && subscription.autoRenew ? "Renews on" : "Ends on"}
            value={active ? formatDay(subscription.endsAt) : "-"}
            note={active ? `Auto renew is ${subscription.autoRenew ? "on" : "off"}` : "No active cycle"}
          />
          <StatCard label="Paid in total" value={formatTaka(totalPaid)} note={`${payments.filter((payment) => payment.status === "PAID").length} paid invoices`} />
        </div>

        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 className="text-lg font-semibold text-ink">Payments and invoices</h2>
            <Link href="/reporter/subscription" className="text-sm font-semibold text-primary hover:underline">
              {active ? "Manage subscription" : "See plans"}
            </Link>
          </div>
          <PaymentHistory payments={payments} invoiceBase="/reporter/billing" />
          <p className="text-xs text-muted">Open an invoice to print it, or download it as a PDF for your records.</p>
        </section>

        <CancelNote />
      </div>
    </ReporterShell>
  );
}
