import Link from "next/link";
import SectionTitle from "@/components/common/SectionTitle";
import EarningsFilters from "@/components/pages/admin/EarningsFilters";
import EarningsSummary from "@/components/pages/admin/EarningsSummary";
import EarningsTable from "@/components/pages/admin/EarningsTable";
import { requireEditor } from "@/lib/currentUser";
import { getReporterEarnings } from "@/lib/earningsData";
import { filterEarnings, isFiltered, readEarningFilters, totalsOf } from "@/lib/earningsFilter";

export default async function EarningsDesk({ searchParams }) {
  await requireEditor();
  const params = await searchParams;
  const filters = readEarningFilters(params);

  const everyone = await getReporterEarnings();
  const monetized = everyone.filter((row) => row.isApproved);
  const regularCount = everyone.length - monetized.length;
  const shown = filterEarnings(monetized, filters);

  return (
    <div className="space-y-8">
      <section>
        <SectionTitle title="Earnings of all monetized reporters" />
        <EarningsSummary totals={totalsOf(monetized)} />
        <p className="mt-2 text-xs text-muted">
          {monetized.length} Monetized {monetized.length === 1 ? "Reporter" : "Reporters"} and {regularCount} Regular{" "}
          {regularCount === 1 ? "Reporter" : "Reporters"}. A reporter becomes monetized when you set a pay rate in{" "}
          <Link href="/admin/reporters" className="font-semibold text-primary hover:underline">
            Reporters
          </Link>
          . Earning is views of published stories divided by the views in the rate, times the amount.
        </p>
      </section>

      <section className="space-y-4">
        <SectionTitle
          title={isFiltered(filters) ? `Monetized reporters (${shown.length} of ${monetized.length})` : `Monetized reporters (${monetized.length})`}
        />
        <EarningsFilters filters={filters} />
        <EarningsTable rows={shown} totals={totalsOf(shown)} />
      </section>
    </div>
  );
}
