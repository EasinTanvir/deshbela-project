import { formatTaka } from "@/lib/earnings";

export default function EarningsSummary({ totals }) {
  const boxes = [
    { label: "Total earned by reporters", value: formatTaka(totals.earned), note: `${totals.views.toLocaleString("en-US")} views on ${totals.stories} stories` },
    { label: "Already paid", value: formatTaka(totals.paid), note: "Payments you have recorded" },
    { label: "Still to pay", value: formatTaka(totals.due), note: "Earned but not paid yet" },
    { label: "Approved for pay", value: `${totals.approved} of ${totals.reporters}`, note: "Reporters with a pay rate" },
  ];

  return (
    <dl className="grid grid-cols-2 border-l border-t border-line lg:grid-cols-4">
      {boxes.map((box) => (
        <div key={box.label} className="border-b border-r border-line px-4 py-4">
          <dt className="text-sm text-muted">{box.label}</dt>
          <dd className="font-serif text-2xl font-bold text-ink sm:text-3xl">{box.value}</dd>
          <dd className="text-xs text-muted">{box.note}</dd>
        </div>
      ))}
    </dl>
  );
}
