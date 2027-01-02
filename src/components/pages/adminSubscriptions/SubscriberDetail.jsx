import Link from "next/link";
import { notFound } from "next/navigation";
import ReporterPhoto from "@/components/common/ReporterPhoto";
import StatCard from "@/components/common/StatCard";
import SubscriberBadge from "@/components/subscription/SubscriberBadge";
import PaymentHistory from "@/components/pages/reporterSubscription/PaymentHistory";
import { isAdmin, requireEditor } from "@/lib/currentUser";
import { formatTaka } from "@/lib/earnings";
import { formatDay } from "@/lib/formatDate";
import { planName } from "@/lib/subscription/plans";
import { getSubscriberDetail } from "@/lib/subscription/subscriptionData";

export default async function SubscriberDetail({ userId }) {
  const user = await requireEditor();
  const canManage = isAdmin(user);
  const detail = await getSubscriberDetail(userId);
  if (!detail) notFound();

  const { person, subscription, payments } = detail;
  const active = Boolean(subscription && subscription.isActive);
  const paid = payments.filter((payment) => payment.status === "PAID");

  return (
    <div className="space-y-8">
      <section className="flex flex-wrap items-center gap-4 rounded-xl border border-line p-5">
        <ReporterPhoto name={person.name} photoUrl={person.photoUrl} sizeClass="h-14 w-14 text-lg" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-semibold text-ink">{person.name}</h2>
            {active && <SubscriberBadge />}
            {person.payAmount > 0 && (
              <span className="rounded-full border border-line px-2.5 py-0.5 text-xs font-semibold text-ink">Monetized Reporter</span>
            )}
          </div>
          <p className="text-sm text-muted">
            {person.email}
            {person.designation ? ` · ${person.designation}` : ""}
          </p>
        </div>
        <Link href="/admin/subscriptions" className="text-sm font-semibold text-primary hover:underline">
          All subscribers
        </Link>
      </section>

      <div className={`grid gap-4 ${canManage ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        <StatCard
          label="Plan"
          value={subscription ? planName(subscription.plan) : "None"}
          note={subscription ? `Started ${formatDay(subscription.startsAt)}` : "Never subscribed"}
        />
        <StatCard
          label={active ? "Ends on" : "Ended on"}
          value={subscription ? formatDay(subscription.endsAt) : "-"}
          note={subscription ? (active ? `${subscription.daysLeft} days left` : "Features are switched off") : "Regular reporter"}
        />
        {canManage && (
          <StatCard label="Paid in total" value={formatTaka(paid.reduce((total, payment) => total + payment.amount, 0))} note={`${paid.length} paid invoices`} />
        )}
      </div>

      {canManage && (
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-ink">Payments</h2>
          <PaymentHistory payments={payments} invoiceBase="/admin/subscription-payments" />
        </section>
      )}
    </div>
  );
}
