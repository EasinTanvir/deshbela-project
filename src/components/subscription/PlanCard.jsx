import { Tag } from "lucide-react";
import { formatDay } from "@/lib/formatDate";
import { planName } from "@/lib/subscription/plans";

const looks = {
  panel: {
    card: "rounded-2xl border bg-paper p-6",
    highlight: "border-primary ring-1 ring-primary",
    normal: "border-line",
    pill: "rounded-full",
    name: "text-lg font-semibold",
    price: "text-4xl font-bold",
  },
  paper: {
    card: "border bg-paper p-6",
    highlight: "border-2 border-ink",
    normal: "border-line",
    pill: "",
    name: "font-serif text-2xl font-black",
    price: "font-serif text-5xl font-black",
  },
};

export default function PlanCard({ offer, highlight = false, look = "panel", children }) {
  const style = looks[look];
  const isYearly = offer.plan === "YEARLY";

  return (
    <article className={`relative flex flex-col ${style.card} ${highlight ? style.highlight : style.normal}`}>
      <div className="absolute -top-3 left-5 right-5 flex justify-between gap-2">
        {highlight ? <span className={`bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wide text-paper ${style.pill}`}>Best value</span> : <span />}
        {offer.discount && (
          <span className={`inline-flex items-center gap-1 bg-ok px-3 py-1 text-xs font-bold uppercase tracking-wide text-paper ${style.pill}`}>
            <Tag className="h-3.5 w-3.5" aria-hidden="true" />
            {offer.discount.label}
          </span>
        )}
      </div>

      <h3 className={`text-ink ${style.name}`}>{planName(offer.plan)}</h3>
      <p className="mt-1 text-sm text-muted">{isYearly ? "Pay once for 12 months" : "Pay every month"}</p>

      <div className="mt-6 flex flex-wrap items-end gap-x-2">
        {offer.discountAmount > 0 && (
          <span className="pb-1 text-lg tabular-nums text-muted line-through decoration-brand/60">{offer.listPrice.toLocaleString("en-US")}</span>
        )}
        <span className={`leading-none tabular-nums text-ink ${style.price}`}>{offer.amount.toLocaleString("en-US")}</span>
        <span className="pb-1 text-sm text-muted">taka / {isYearly ? "year" : "month"}</span>
      </div>

      {isYearly ? (
        <p className="mt-2 text-sm text-muted">
          {offer.perMonth} taka a month instead of {offer.perMonth + offer.saving / 12}.{" "}
          <span className="font-semibold text-ok">You save {offer.saving.toLocaleString("en-US")} taka.</span>
        </p>
      ) : (
        <p className="mt-2 text-sm text-muted">Renew each month. Stop any time after the month ends.</p>
      )}

      {offer.discountAmount > 0 && (
        <p className={`mt-4 border border-dashed border-ok/50 bg-ok/5 px-3 py-2 text-xs text-ink ${look === "panel" ? "rounded-lg" : ""}`}>
          <span className="font-semibold text-ok">{offer.discount.title}</span>: {offer.discountAmount.toLocaleString("en-US")} taka off this payment. Ends{" "}
          {formatDay(offer.discount.endsAt)}.
        </p>
      )}

      <div className="mt-auto pt-6">{children}</div>
    </article>
  );
}
