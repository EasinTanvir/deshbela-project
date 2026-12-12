import { formatTaka } from "@/lib/earnings";

export default function EarningsSummary({ totals }) {
  const boxes = [
    { label: "Total Author Earnings", value: formatTaka(totals.earned), note: `${totals.views.toLocaleString("en-US")} views on ${totals.stories} stories`, tone: "text-ink" },
    { label: "Total Paid Out", value: formatTaka(totals.paid), note: "Payments you have recorded", tone: "text-ink" },
    { label: "Pending Payouts", value: formatTaka(totals.due), note: "Earned but not paid yet", tone: "text-brand" },
  ];

  return (
    <dl className="grid grid-cols-1 border-l border-t border-line sm:grid-cols-3">
      {boxes.map((box) => (
        <div key={box.label} className="border-b border-r border-line px-4 py-4">
          <dt className="text-sm text-muted">{box.label}</dt>
          <dd className={`font-serif text-2xl font-bold sm:text-3xl ${box.tone}`}>{box.value}</dd>
          <dd className="text-xs text-muted">{box.note}</dd>
        </div>
      ))}
    </dl>
  );
}
