import { formatTaka, isPaidReporter } from "@/lib/earnings";

export default function EarningsPanel({ performance }) {
  const isPaid = isPaidReporter(performance);

  return (
    <section aria-label="Earnings" className="border border-line bg-surface p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-muted">Total earnings</p>
          <p className="font-serif text-4xl font-bold text-ink">{formatTaka(performance.earnings)}</p>
          <p className="text-xs text-muted">
            {isPaid
              ? `${performance.payAmount} taka for every ${performance.payViews.toLocaleString("en-US")} views`
              : "From all your published stories"}
          </p>
          {isPaid && (
            <p className="mt-1 text-sm text-ink">
              Paid to you: <span className="font-semibold">{formatTaka(performance.paid)}</span> · Waiting for payment:{" "}
              <span className="font-semibold">{formatTaka(performance.due)}</span>
            </p>
          )}
        </div>

        {isPaid ? (
          <div className="border border-ink px-4 py-3 sm:max-w-sm">
            <p className="text-sm font-semibold uppercase tracking-wide text-ink">Paid member</p>
            <p className="text-sm text-muted">
              You earn from every view. Write and share more news to earn more.
            </p>
          </div>
        ) : (
          <div className="border border-line px-4 py-3 sm:max-w-sm">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand">Not approved for payment yet</p>
            <p className="text-sm text-muted">
              Keep publishing good stories. Once the administrator approves your pay, your views will turn into earnings.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
