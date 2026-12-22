import { BadgePercent } from "lucide-react";
import { formatDay } from "@/lib/formatDate";

export default function DiscountBanner({ offers, look = "panel" }) {
  const discounted = offers.filter((offer) => offer.discount);
  if (discounted.length === 0) return null;

  const { discount } = discounted[0];
  const plans = discounted.length === offers.length ? "every plan" : `the ${discounted[0].plan.toLowerCase()} plan`;
  const frame =
    look === "paper"
      ? "border-y-2 border-ink bg-surface px-4 py-3"
      : "rounded-xl border border-dashed border-ok/50 bg-ok/5 px-4 py-3";

  return (
    <div className={`flex flex-wrap items-center gap-3 ${frame}`}>
      <span className={`flex h-10 w-10 shrink-0 items-center justify-center bg-ok text-paper ${look === "paper" ? "" : "rounded-full"}`}>
        <BadgePercent className="h-5 w-5" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-ink">
          {discount.title}: <span className="text-ok">{discount.label}</span> on {plans}
        </p>
        <p className="text-xs text-muted">The price below already includes it. Offer ends on {formatDay(discount.endsAt)}.</p>
      </div>
    </div>
  );
}
