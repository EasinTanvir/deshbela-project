import Link from "next/link";
import CancelNote from "@/components/subscription/CancelNote";
import DiscountBanner from "@/components/subscription/DiscountBanner";
import PlanFeatures from "@/components/subscription/PlanFeatures";
import PausedNotice from "@/components/pages/reporterSubscription/PausedNotice";
import PlanChoice from "@/components/pages/reporterSubscription/PlanChoice";
import SubscriptionStatus from "@/components/pages/reporterSubscription/SubscriptionStatus";
import ReporterShell from "@/components/pages/reporter/ReporterShell";
import { requireReporter } from "@/lib/currentUser";
import { canPayNow, getOffers, getSubscription } from "@/lib/subscription/subscriptionData";
import { getSubscriptionSettings } from "@/lib/subscription/subscriptionSettings";

export default async function ReporterSubscription() {
  const user = await requireReporter();
  const [settings, subscription] = await Promise.all([getSubscriptionSettings(), getSubscription(user.id)]);
  const offers = await getOffers(settings);
  const active = Boolean(subscription && subscription.isActive);
  const paused = !settings.enabled;
  const canPay = canPayNow(subscription) && (!paused || active);

  return (
    <ReporterShell title="Subscription" href="/reporter/subscription">
      <div className="space-y-10">
        {paused && <PausedNotice hasSubscription={active} />}

        {active ? (
          <SubscriptionStatus subscription={subscription} />
        ) : (
          <section className="max-w-2xl">
            <h2 className="text-xl font-semibold text-ink">Write faster and reach more readers</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              A subscription adds AI writing tools and a personal assistant to your desk, and puts your new stories at the top of the news
              feed. Regular reporting stays free, as it is now.
            </p>
          </section>
        )}

        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 className="text-lg font-semibold text-ink">{active ? "Renew your plan" : "Choose a plan"}</h2>
            <Link href="/reporter/billing" className="text-sm font-semibold text-primary hover:underline">
              Billing and invoices
            </Link>
          </div>
          {canPay && <DiscountBanner offers={offers} />}
          <PlanChoice offers={offers} subscription={subscription} canPay={canPay} paused={paused} />
        </section>

        <section className="space-y-5">
          <h2 className="text-lg font-semibold text-ink">What you get</h2>
          <PlanFeatures />
        </section>

        <CancelNote />
      </div>
    </ReporterShell>
  );
}
