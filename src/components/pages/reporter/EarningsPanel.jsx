import { formatTaka, isPaidReporter } from "@/lib/earnings";

export default function EarningsPanel({ performance }) {
  const isMonetized = isPaidReporter(performance);

  const boxes = [
    { label: "Total Earnings", value: formatTaka(performance.earnings), note: "Lifetime earnings", tone: "text-ink" },
    { label: "Available Balance", value: formatTaka(performance.due), note: "Earned but not paid yet", tone: "text-brand" },
    { label: "Total Paid Out", value: formatTaka(performance.paid), note: "Paid to you so far", tone: "text-ink" },
  ];

  return (
    <section aria-label="Earnings" className="space-y-4">
      <div
        className={`border px-4 py-3 ${isMonetized ? "border-ink" : "border-line bg-surface"}`}
      >
        {isMonetized ? (
          <>
            <p className="text-sm font-semibold uppercase tracking-wide text-ink">Monetized Author</p>
            <p className="text-sm text-muted">
              Your stories earn {performance.payAmount} taka for every {performance.payViews.toLocaleString("en-US")} views. Write and
              share more news to earn more.
            </p>
          </>
        ) : (
          <>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand">Regular Author</p>
            <p className="text-sm text-muted">
              Your stories are not earning money yet. Keep publishing good stories. When the administrator monetizes your account, your
              views will turn into earnings.
            </p>
          </>
        )}
      </div>

      <dl className="grid grid-cols-1 border-l border-t border-line sm:grid-cols-3">
        {boxes.map((box) => (
          <div key={box.label} className="border-b border-r border-line px-4 py-4">
            <dt className="text-sm text-muted">{box.label}</dt>
            <dd className={`font-serif text-3xl font-bold ${box.tone}`}>{box.value}</dd>
            <dd className="text-xs text-muted">{box.note}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
