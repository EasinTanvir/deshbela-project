import { CalendarClock } from "lucide-react";
import SubscriberBadge from "@/components/subscription/SubscriberBadge";
import AutoRenewSwitch from "@/components/pages/reporterSubscription/AutoRenewSwitch";
import { formatDay } from "@/lib/formatDate";
import { planName, RENEW_WINDOW_DAYS } from "@/lib/subscription/plans";

function cycleProgress(subscription) {
  const end = new Date(subscription.endsAt);
  const start = new Date(subscription.endsAt);
  if (subscription.plan === "YEARLY") start.setUTCFullYear(start.getUTCFullYear() - 1);
  else start.setUTCMonth(start.getUTCMonth() - 1);
  const used = (Date.now() - start.getTime()) / (end.getTime() - start.getTime());
  return Math.min(100, Math.max(4, Math.round(used * 100)));
}

export default function SubscriptionStatus({ subscription }) {
  const endingSoon = subscription.daysLeft <= RENEW_WINDOW_DAYS;

  return (
    <section className="rounded-2xl border border-line bg-paper p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <SubscriberBadge />
          <h2 className="mt-3 text-xl font-semibold text-ink">You already have a subscription</h2>
          <p className="mt-1 text-sm text-muted">
            {planName(subscription.plan)} plan, active since {formatDay(subscription.startsAt)}.
          </p>
        </div>
        <div className="text-right">
          <p className="text-3xl font-bold tabular-nums text-ink">{subscription.daysLeft}</p>
          <p className="text-xs text-muted">{subscription.daysLeft === 1 ? "day left" : "days left"}</p>
        </div>
      </div>

      <div className="mt-5">
        <div className="h-2 overflow-hidden rounded-full bg-desk">
          <div className="h-full rounded-full bg-primary" style={{ width: `${cycleProgress(subscription)}%` }} />
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-muted">
          <CalendarClock className="h-4 w-4" aria-hidden="true" />
          This cycle ends on <span className="font-semibold text-ink">{formatDay(subscription.endsAt)}</span>
        </p>
      </div>

      {endingSoon && (
        <p role="status" className="mt-5 rounded-lg border border-primary/30 bg-primary-soft px-4 py-3 text-sm text-ink">
          {subscription.autoRenew
            ? "Auto renew is on. Your plan ends soon, so renew it below to keep every tool without a break."
            : "Your plan ends soon. Renew it below if you want to keep the tools."}
        </p>
      )}

      <div className="mt-5">
        <AutoRenewSwitch initialOn={subscription.autoRenew} />
      </div>
    </section>
  );
}
