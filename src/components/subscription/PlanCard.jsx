import { Check, Tag } from "lucide-react";
import { formatDay } from "@/lib/formatDate";
import { planName, SUBSCRIPTION_FEATURES } from "@/lib/subscription/plans";

const looks = {
  panel: {
    card: "rounded-2xl border border-line bg-paper p-6 shadow-sm",
    tag: "rounded-md",
    name: "text-base font-semibold",
    price: "text-5xl font-bold tracking-tight",
    tick: "rounded-full",
    note: "rounded-lg",
  },
  paper: {
    card: "border bg-paper p-6",
    tag: "",
    name: "font-serif text-xl font-bold",
    price: "font-serif text-5xl font-black",
    tick: "",
    note: "",
  },
};

function extrasFor(offer) {
  if (offer.plan === "YEARLY") {
    return [`Save ${offer.saving.toLocaleString("en-US")} taka a year`, "One payment for 12 months"];
  }
  return ["Pay month by month", "Renew in the last 7 days"];
}

export default function PlanCard({ offer, highlight = false, look = "panel", children }) {
  const style = looks[look];
  const isYearly = offer.plan === "YEARLY";
  const items = [...SUBSCRIPTION_FEATURES.map((feature) => feature.title), ...extrasFor(offer)];
  const border = look === "paper" ? (highlight ? "border-2 border-ink" : "border-line") : highlight ? "border-ink" : "";

  return (
    <article className={`flex flex-col ${style.card} ${border}`}>
      <div className="flex min-h-7 items-start justify-between gap-2">
        <h3 className={`text-ink ${style.name}`}>{planName(offer.plan)} plan</h3>
        <div className="flex flex-wrap justify-end gap-1.5">
          {offer.discount && (
            <span className={`inline-flex items-center gap-1 bg-ok px-2 py-1 text-xs font-semibold text-paper ${style.tag}`}>
              <Tag className="h-3 w-3" aria-hidden="true" />
              {offer.discount.label}
            </span>
          )}
          {highlight && <span className={`bg-ink px-2 py-1 text-xs font-semibold text-paper ${style.tag}`}>Best value</span>}
        </div>
      </div>

      <div className="mt-5 flex items-end gap-2">
        <span className={`leading-none tabular-nums text-ink ${style.price}`}>{offer.amount.toLocaleString("en-US")}</span>
        <span className="pb-0.5 text-xs leading-tight text-muted">
          taka
          <br />
          per {isYearly ? "year" : "month"}
        </span>
        {offer.discountAmount > 0 && (
          <span className="ml-auto pb-0.5 text-sm tabular-nums text-muted line-through">{offer.listPrice.toLocaleString("en-US")}</span>
        )}
      </div>
      <p className="mt-2 text-sm text-muted">
        {isYearly ? `Only ${offer.perMonth} taka a month, paid once a year.` : "Pay every month. Stop any time after the month ends."}
      </p>

      <div className="mt-6">{children}</div>

      <div className="mt-6 border-t border-line pt-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink">Features</p>
        <p className="mt-1 text-sm text-muted">{isYearly ? "Everything in Monthly, plus..." : "Every subscriber tool..."}</p>
        <ul className="mt-4 space-y-3">
          {items.map((item) => (
            <li key={item} className="flex items-center gap-3 text-sm text-ink">
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center ${style.tick} ${highlight ? "bg-ink text-paper" : "bg-desk text-ink"}`}
              >
                <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      {offer.discountAmount > 0 && (
        <p className={`mt-6 border border-dashed border-ok/50 bg-ok/5 px-3 py-2 text-xs text-ink ${style.note}`}>
          <span className="font-semibold text-ok">{offer.discount.title}</span>: {offer.discountAmount.toLocaleString("en-US")} taka off this
          payment. Ends {formatDay(offer.discount.endsAt)}.
        </p>
      )}
    </article>
  );
}
