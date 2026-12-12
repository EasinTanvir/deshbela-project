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

  const allRows = await getReporterEarnings();
  const shown = filterEarnings(allRows, filters);

  return (
    <div className="space-y-8">
      <section>
        <SectionTitle title="All reporters together" />
        <EarningsSummary totals={totalsOf(allRows)} />
        <p className="mt-2 text-xs text-muted">
          Earning = views of published stories divided by the views in the rate, times the amount. Change a rate in{" "}
          <Link href="/admin/reporters" className="font-semibold text-brand hover:underline">
            Reporters
          </Link>
          .
        </p>
      </section>

      <section className="space-y-4">
        <SectionTitle title={isFiltered(filters) ? `Reporters (${shown.length} of ${allRows.length})` : `Reporters (${allRows.length})`} />
        <EarningsFilters filters={filters} />
        <EarningsTable rows={shown} totals={totalsOf(shown)} />
      </section>
    </div>
  );
}
