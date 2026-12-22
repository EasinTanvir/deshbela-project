import Link from "next/link";
import { removeDiscount, toggleDiscount } from "@/actions/admin/discountActions";
import ActionButton from "@/components/common/ActionButton";
import { formatDay } from "@/lib/formatDate";
import { discountLabel, planName } from "@/lib/subscription/plans";

const STATES = {
  RUNNING: { label: "Running now", tone: "bg-ok/10 text-ok" },
  UPCOMING: { label: "Starts later", tone: "bg-info/10 text-info" },
  ENDED: { label: "Ended", tone: "bg-desk text-muted" },
  PAUSED: { label: "Paused", tone: "bg-warn/10 text-warn" },
};

export default function DiscountList({ discounts }) {
  if (discounts.length === 0) {
    return <p className="rounded-xl border border-dashed border-line py-10 text-center text-sm text-muted">No discount yet. Add your first offer.</p>;
  }

  return (
    <ul className="space-y-3">
      {discounts.map((discount) => {
        const state = STATES[discount.state];
        return (
          <li key={discount.id} className="flex flex-wrap items-center gap-4 rounded-xl border border-line p-4">
            <span className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-lg border-2 border-dashed border-ok/50 bg-ok/5 text-center leading-none text-ok">
              <span className="text-base font-bold">{discount.kind === "PERCENT" ? `${discount.amount}%` : discount.amount}</span>
              <span className="mt-0.5 text-[10px] font-semibold uppercase">{discount.kind === "PERCENT" ? "off" : "taka off"}</span>
            </span>
            <div className="min-w-0 flex-1">
              <p className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-ink">{discount.title}</span>
                <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${state.tone}`}>{state.label}</span>
              </p>
              <p className="mt-0.5 text-xs text-muted">
                {discountLabel(discount)} on {discount.plan === "ALL" ? "both plans" : `the ${planName(discount.plan).toLowerCase()} plan`} ·{" "}
                {formatDay(discount.startsAt)} to {formatDay(discount.endsAt)}
                {discount.createdByName ? ` · added by ${discount.createdByName}` : ""}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <Link href={`/admin/subscription-discounts?edit=${discount.id}`} className="rounded-lg border border-line px-3 py-1.5 font-semibold text-ink hover:bg-desk">
                Edit
              </Link>
              <ActionButton
                action={toggleDiscount}
                fields={{ discountId: discount.id }}
                busyText="..."
                className="rounded-lg border border-line px-3 py-1.5 font-semibold text-ink hover:bg-desk"
              >
                {discount.status === "ACTIVE" ? "Pause" : "Turn on"}
              </ActionButton>
              <ActionButton
                action={removeDiscount}
                fields={{ discountId: discount.id }}
                confirmText={`Delete "${discount.title}"?`}
                busyText="..."
                className="rounded-lg px-3 py-1.5 font-semibold text-brand hover:bg-brand-soft"
              >
                Delete
              </ActionButton>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
