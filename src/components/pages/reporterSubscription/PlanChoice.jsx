import PlanCard from "@/components/subscription/PlanCard";
import BuyButton from "@/components/pages/reporterSubscription/BuyButton";
import { formatDay } from "@/lib/formatDate";
import { planName, RENEW_WINDOW_DAYS } from "@/lib/subscription/plans";

function buttonFor(offer, { subscription, canPay, paused }) {
  const active = subscription && subscription.isActive;
  if (paused && !active) return { label: "Paused for now", disabled: true };
  if (!canPay) {
    const opens = new Date(new Date(subscription.endsAt).getTime() - RENEW_WINDOW_DAYS * 24 * 60 * 60 * 1000).toISOString();
    return { label: `Renew from ${formatDay(opens)}`, disabled: true };
  }
  if (active) return { label: `Renew with ${planName(offer.plan).toLowerCase()} plan`, disabled: false };
  return { label: `Subscribe ${planName(offer.plan).toLowerCase()}`, disabled: false };
}

export default function PlanChoice({ offers, subscription, canPay, paused }) {
  return (
    <div className="grid gap-6 pt-3 md:grid-cols-2">
      {offers.map((offer) => {
        const highlight = offer.plan === "YEARLY";
        const button = buttonFor(offer, { subscription, canPay, paused });
        return (
          <PlanCard key={offer.plan} offer={offer} highlight={highlight}>
            <BuyButton plan={offer.plan} label={button.label} disabled={button.disabled} highlight={highlight} />
            <p className="mt-2 text-center text-xs text-muted">Secure payment by SSLCommerz: card, bKash, Nagad or bank.</p>
          </PlanCard>
        );
      })}
    </div>
  );
}
