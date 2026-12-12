import Link from "next/link";
import ReporterPhoto from "@/components/common/ReporterPhoto";
import { formatTaka } from "@/lib/earnings";

export default function EarningsTable({ rows, totals }) {
  if (rows.length === 0) {
    return <p className="border-y border-line py-10 text-center text-muted">No reporter matches these filters.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[46rem] border-y border-line text-left text-sm">
        <thead>
          <tr className="border-b border-ink text-xs uppercase tracking-wide text-muted">
            <th scope="col" className="py-2 pr-3 font-semibold">Reporter</th>
            <th scope="col" className="py-2 pr-3 font-semibold">Rate</th>
            <th scope="col" className="py-2 pr-3 text-right font-semibold">Stories</th>
            <th scope="col" className="py-2 pr-3 text-right font-semibold">Views</th>
            <th scope="col" className="py-2 pr-3 text-right font-semibold">Earned</th>
            <th scope="col" className="py-2 pr-3 text-right font-semibold">Paid</th>
            <th scope="col" className="py-2 text-right font-semibold">Due</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((row) => (
            <tr key={row.userId}>
              <td className="py-3 pr-3">
                <div className="flex items-center gap-3">
                  <ReporterPhoto name={row.name} photoUrl={row.photoUrl} sizeClass="h-10 w-10 text-sm" />
                  <div className="min-w-0">
                    <Link href={`/admin/earnings/${row.userId}`} className="font-serif font-semibold text-ink hover:underline">
                      {row.name}
                    </Link>
                    <p className="text-xs text-muted">{row.designation}</p>
                  </div>
                </div>
              </td>
              <td className="py-3 pr-3 text-xs text-muted">
                {row.isApproved ? (
                  `${row.payAmount} taka per ${row.payViews.toLocaleString("en-US")} views`
                ) : (
                  <span className="font-semibold text-brand">Not approved</span>
                )}
              </td>
              <td className="py-3 pr-3 text-right tabular-nums text-ink">{row.stories}</td>
              <td className="py-3 pr-3 text-right tabular-nums text-ink">{row.views.toLocaleString("en-US")}</td>
              <td className="py-3 pr-3 text-right font-semibold tabular-nums text-ink">{formatTaka(row.earned)}</td>
              <td className="py-3 pr-3 text-right tabular-nums text-muted">{formatTaka(row.paid)}</td>
              <td className={`py-3 text-right font-semibold tabular-nums ${row.due > 0 ? "text-brand" : "text-muted"}`}>
                {formatTaka(row.due)}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="border-t-2 border-ink font-semibold text-ink">
            <td className="py-3 pr-3">Total ({totals.reporters})</td>
            <td />
            <td className="py-3 pr-3 text-right tabular-nums">{totals.stories}</td>
            <td className="py-3 pr-3 text-right tabular-nums">{totals.views.toLocaleString("en-US")}</td>
            <td className="py-3 pr-3 text-right tabular-nums">{formatTaka(totals.earned)}</td>
            <td className="py-3 pr-3 text-right tabular-nums">{formatTaka(totals.paid)}</td>
            <td className="py-3 text-right tabular-nums">{formatTaka(totals.due)}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
