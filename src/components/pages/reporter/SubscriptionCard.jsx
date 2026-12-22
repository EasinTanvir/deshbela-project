import { Crown, Sparkles } from "lucide-react";
import Link from "next/link";
import SubscriberBadge from "@/components/subscription/SubscriberBadge";
import { formatDay } from "@/lib/formatDate";
import { planName, RENEW_WINDOW_DAYS } from "@/lib/subscription/plans";

export default function SubscriptionCard({ subscription, cheapestPerMonth, paused }) {
  if (subscription && subscription.isActive) {
    const endingSoon = subscription.daysLeft <= RENEW_WINDOW_DAYS;
    return (
      <section className="flex flex-wrap items-center gap-4 rounded-xl border border-warn/30 bg-warn/5 p-5">
        <Crown className="h-8 w-8 shrink-0 text-warn" strokeWidth={1.5} aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <SubscriberBadge />
          <p className="mt-1.5 text-sm text-ink">
            {planName(subscription.plan)} plan until <span className="font-semibold">{formatDay(subscription.endsAt)}</span> ·{" "}
            {subscription.daysLeft} days left · auto renew {subscription.autoRenew ? "on" : "off"}
          </p>
          <p className="text-xs text-muted">AI writing tools and your assistant (bottom right) are on. Your new stories show first in the news feed.</p>
        </div>
        <Link
          href="/reporter/subscription"
          className={`rounded-lg px-4 py-2 text-sm font-semibold ${endingSoon ? "bg-primary text-paper hover:bg-primary-dark" : "border border-line bg-paper text-ink hover:bg-desk"}`}
        >
          {endingSoon ? "Renew now" : "Manage plan"}
        </Link>
      </section>
    );
  }

  if (paused) return null;

  return (
    <section className="flex flex-wrap items-center gap-4 rounded-xl border border-dashed border-primary/40 bg-primary-soft/50 p-5">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-paper">
        <Sparkles className="h-5 w-5" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-ink">Write faster with a subscription</p>
        <p className="text-sm text-muted">
          AI writing tools, a personal assistant and top place in the news feed, from {cheapestPerMonth} taka a month.
          {subscription ? ` Your last plan ended on ${formatDay(subscription.endsAt)}.` : ""}
        </p>
      </div>
      <Link href="/reporter/subscription" className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-paper hover:bg-primary-dark">
        See plans
      </Link>
    </section>
  );
}
