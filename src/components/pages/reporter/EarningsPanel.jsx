import Link from "next/link";
import StatCard from "@/components/common/StatCard";
import { formatTaka, isPaidReporter } from "@/lib/earnings";

export default function EarningsPanel({ performance, showLink = false }) {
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
            <p className="text-sm font-semibold uppercase tracking-wide text-ink">Monetized Reporter</p>
            <p className="text-sm text-muted">
              Your stories earn {performance.payAmount} taka for every {performance.payViews.toLocaleString("en-US")} views. Write and
              share more news to earn more.
            </p>
          </>
        ) : (
          <>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand">Regular Reporter</p>
            <p className="text-sm text-muted">
              Your stories are not earning money yet. Keep publishing good stories. When the administrator monetizes your account, your
              views will turn into earnings.
            </p>
          </>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {boxes.map((box) => (
          <StatCard key={box.label} {...box} />
        ))}
      </div>

      {showLink && (
        <p className="text-sm">
          <Link href="/reporter/earnings" className="font-semibold text-primary hover:underline">
            See my payments and contact details
          </Link>
        </p>
      )}
    </section>
  );
}
