import { formatTaka } from "@/lib/earnings";
import formatDate from "@/lib/formatDate";

export default function PaymentRecords({ payouts, total }) {
  if (payouts.length === 0) {
    return (
      <p className="border-y border-line py-8 text-center text-muted">
        No payment has been made to you yet. When the administrator pays you, the record appears here with the date and the reference.
      </p>
    );
  }

  return (
    <div>
      <ul className="divide-y divide-line border-y border-line">
        {payouts.map((payout) => (
          <li key={payout.id} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
            <div className="min-w-0">
              <p className="text-xs text-muted">
                <time dateTime={payout.paidAt}>{formatDate(payout.paidAt)}</time> · paid by {payout.recordedByName}
              </p>
              {payout.note ? (
                <p className="mt-1 text-sm text-ink">{payout.note}</p>
              ) : (
                <p className="mt-1 text-sm text-muted">No reference was added.</p>
              )}
            </div>
            <p className="font-serif text-2xl font-bold text-ink sm:shrink-0">{formatTaka(payout.amount)}</p>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-right text-sm text-muted">
        Total received: <span className="font-semibold text-ink">{formatTaka(total)}</span>
      </p>
    </div>
  );
}
