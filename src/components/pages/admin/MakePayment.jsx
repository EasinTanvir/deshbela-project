import Link from "next/link";
import { notFound } from "next/navigation";
import ReporterPhoto from "@/components/common/ReporterPhoto";
import FormPanel from "@/components/dashboard/FormPanel";
import PayoutForm from "@/components/pages/admin/PayoutForm";
import PayoutHistory from "@/components/pages/admin/PayoutHistory";
import { requireAdmin } from "@/lib/currentUser";
import { formatTaka } from "@/lib/earnings";
import { getPayouts, getReporterEarning } from "@/lib/earningsData";

export default async function MakePayment({ params }) {
  await requireAdmin();
  const { id } = await params;
  const reporter = await getReporterEarning(id);
  if (!reporter || !reporter.isApproved) notFound();

  const payouts = await getPayouts(reporter.userId);
  const figures = [
    { label: "Earned", value: formatTaka(reporter.earned) },
    { label: "Paid before", value: formatTaka(reporter.paid) },
    { label: "Due now", value: formatTaka(reporter.due), strong: true },
  ];

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
      <div className="min-w-0 space-y-6">
        <FormPanel title="Payment details" description="Pay for every view since the last payment. Views from before monetization are never counted.">
          <PayoutForm key={`${reporter.userId}-${reporter.due}`} reporterId={reporter.userId} due={reporter.due} unpaidViews={reporter.unpaidViews} />
        </FormPanel>

        <FormPanel title="Payments made before">
          <PayoutHistory payouts={payouts.slice(0, 5)} />
        </FormPanel>
      </div>

      <aside className="space-y-6">
        <section className="rounded-xl border border-line bg-paper p-5">
          <div className="flex items-center gap-3">
            <ReporterPhoto name={reporter.name} photoUrl={reporter.photoUrl} sizeClass="h-12 w-12 text-base" />
            <div className="min-w-0">
              <p className="truncate font-semibold text-ink">{reporter.name}</p>
              <p className="text-xs text-muted">
                {reporter.payAmount} taka per {reporter.payViews.toLocaleString("en-US")} views
              </p>
            </div>
          </div>
          <dl className="mt-5 divide-y divide-line border-t border-line">
            {figures.map((figure) => (
              <div key={figure.label} className="flex items-baseline justify-between py-2.5 text-sm">
                <dt className="text-muted">{figure.label}</dt>
                <dd className={`tabular-nums ${figure.strong ? "text-lg font-bold text-ink" : "text-ink"}`}>{figure.value}</dd>
              </div>
            ))}
          </dl>
          <Link
            href={`/admin/earnings/${reporter.userId}`}
            className="mt-4 block text-sm font-semibold text-primary hover:underline"
          >
            See earning by story
          </Link>
        </section>
      </aside>
    </div>
  );
}
