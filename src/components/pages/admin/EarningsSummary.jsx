import StatCard from "@/components/common/StatCard";
import { formatTaka } from "@/lib/earnings";

export default function EarningsSummary({ totals }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <StatCard
        label="Total Reporter Earnings"
        value={formatTaka(totals.earned)}
        note={`${totals.views.toLocaleString("en-US")} views on ${totals.stories} stories`}
      />
      <StatCard label="Total Paid Out" value={formatTaka(totals.paid)} note="Payments you have recorded" />
      <StatCard label="Pending Payouts" value={formatTaka(totals.due)} note="Earned but not paid yet" tone="text-brand" />
    </div>
  );
}
