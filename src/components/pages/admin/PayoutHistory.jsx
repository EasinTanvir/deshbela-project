import { removePayout } from "@/actions/admin/earningActions";
import ActionButton from "@/components/common/ActionButton";
import { formatTaka } from "@/lib/earnings";
import formatDate from "@/lib/formatDate";

export default function PayoutHistory({ payouts }) {
  if (payouts.length === 0) {
    return <p className="border-y border-line py-6 text-center text-sm text-muted">No payment has been recorded yet.</p>;
  }

  return (
    <ul className="divide-y divide-line border-y border-line">
      {payouts.map((payout) => (
        <li key={payout.id} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
          <div>
            <p className="font-semibold text-ink">{formatTaka(payout.amount)}</p>
            <p className="text-xs text-muted">
              <time dateTime={payout.paidAt}>{formatDate(payout.paidAt)}</time> · by {payout.recordedByName}
              {payout.note && ` · ${payout.note}`}
            </p>
          </div>
          {payout.isLatest && (
            <ActionButton
              action={removePayout}
              fields={{ payoutId: payout.id }}
              className="text-sm font-semibold text-brand hover:underline"
              confirmText="Remove this payment record? Its views will be due again."
            >
              Remove
            </ActionButton>
          )}
        </li>
      ))}
    </ul>
  );
}
