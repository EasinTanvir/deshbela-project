import StatCard from "@/components/common/StatCard";
import { formatTaka } from "@/lib/earnings";

export default function PerformanceTotals({ performance }) {
  const approval =
    performance.approvalRate === null
      ? { value: "-", note: "No reviews yet" }
      : {
          value: `${performance.approvalRate}%`,
          note: `${performance.approvedCount} of ${performance.reviewCount} reviews approved`,
        };

  const totals = [
    { label: "Published stories", value: performance.publishedCount, note: "On the site now" },
    { label: "Total views", value: performance.totalViews.toLocaleString("en-US"), note: "All published stories" },
    { label: "Average views", value: performance.averageViews.toLocaleString("en-US"), note: "Per story" },
    { label: "Approval rate", value: approval.value, note: approval.note },
    {
      label: "Earnings",
      value: formatTaka(performance.earnings),
      note:
        performance.payAmount > 0
          ? `${performance.payAmount} taka per ${performance.payViews.toLocaleString("en-US")} views`
          : "Regular Reporter: no pay rate yet",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
      {totals.map((total) => (
        <StatCard key={total.label} label={total.label} value={total.value} note={total.note} />
      ))}
    </div>
  );
}
