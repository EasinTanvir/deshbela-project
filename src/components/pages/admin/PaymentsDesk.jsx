import Link from "next/link";
import StatCard from "@/components/common/StatCard";
import ReporterPhoto from "@/components/common/ReporterPhoto";
import DashboardCard from "@/components/dashboard/DashboardCard";
import { requireEditor } from "@/lib/currentUser";
import { formatTaka } from "@/lib/earnings";
import { getReporterEarnings } from "@/lib/earningsData";

export default async function PaymentsDesk() {
  await requireEditor();
  const monetized = (await getReporterEarnings()).filter((row) => row.isApproved).sort((a, b) => b.due - a.due);
  const waiting = monetized.filter((row) => row.due > 0);
  const totalDue = waiting.reduce((sum, row) => sum + row.due, 0);
  const totalPaid = monetized.reduce((sum, row) => sum + row.paid, 0);

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Due to reporters" value={formatTaka(totalDue)} />
        <StatCard label="Reporters waiting" value={waiting.length} />
        <StatCard label="Paid so far" value={formatTaka(totalPaid)} />
      </div>

      <DashboardCard title="Monetized reporters" href="/admin/earnings" linkLabel="Earning details">
        {monetized.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted">
            No reporter is monetized yet. Set a pay rate in Reporters first.
          </p>
        ) : (
          <div className="relative -mx-5 overflow-x-auto">
            <table className="w-full min-w-[40rem] text-left text-sm">
              <thead>
                <tr className="border-b border-line text-xs text-muted">
                  <th scope="col" className="px-5 pb-3 font-medium">Reporter</th>
                  <th scope="col" className="px-3 pb-3 text-right font-medium">Earned</th>
                  <th scope="col" className="px-3 pb-3 text-right font-medium">Paid</th>
                  <th scope="col" className="px-3 pb-3 text-right font-medium">Due now</th>
                  <th scope="col" className="px-5 pb-3 text-right font-medium">
                    <span className="sr-only">Action</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {monetized.map((row) => (
                  <tr key={row.userId}>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <ReporterPhoto name={row.name} photoUrl={row.photoUrl} sizeClass="h-9 w-9 text-sm" />
                        <div className="min-w-0">
                          <Link href={`/admin/earnings/${row.userId}`} className="font-semibold text-ink hover:text-primary">
                            {row.name}
                          </Link>
                          <p className="text-xs text-muted">
                            {row.payAmount} taka per {row.payViews.toLocaleString("en-US")} views
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-right tabular-nums text-ink">{formatTaka(row.earned)}</td>
                    <td className="px-3 py-3 text-right tabular-nums text-ink">{formatTaka(row.paid)}</td>
                    <td className="px-3 py-3 text-right font-semibold tabular-nums text-ink">{formatTaka(row.due)}</td>
                    <td className="px-5 py-3 text-right">
                      {row.due > 0 ? (
                        <Link
                          href={`/admin/payments/${row.userId}`}
                          className="inline-flex rounded-lg bg-primary px-3.5 py-1.5 text-xs font-semibold text-paper hover:bg-primary-dark"
                        >
                          Pay now
                        </Link>
                      ) : (
                        <span className="text-xs text-muted">Nothing due</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </DashboardCard>
    </div>
  );
}
