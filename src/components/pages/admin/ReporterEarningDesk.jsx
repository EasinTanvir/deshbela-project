import Link from "next/link";
import { notFound } from "next/navigation";
import StatCard from "@/components/common/StatCard";
import ReporterPhoto from "@/components/common/ReporterPhoto";
import SectionTitle from "@/components/common/SectionTitle";
import EarningArticles from "@/components/pages/admin/EarningArticles";
import ContactReporter from "@/components/pages/admin/ContactReporter";
import PayoutForm from "@/components/pages/admin/PayoutForm";
import PayoutHistory from "@/components/pages/admin/PayoutHistory";
import { isAdmin, requireEditor } from "@/lib/currentUser";
import { formatTaka } from "@/lib/earnings";
import { getEarningArticles, getPayouts, getReporterEarning } from "@/lib/earningsData";

export default async function ReporterEarningDesk({ params }) {
  const user = await requireEditor();
  const { id } = await params;
  const reporter = await getReporterEarning(id);
  if (!reporter) notFound();

  const [articles, payouts] = await Promise.all([
    getEarningArticles(reporter.userId, reporter.payAmount, reporter.payViews),
    getPayouts(reporter.userId),
  ]);

  const boxes = [
    { label: "Views", value: reporter.views.toLocaleString("en-US"), note: `${reporter.stories} published stories` },
    { label: "Earned", value: formatTaka(reporter.earned), note: "From all views" },
    { label: "Paid", value: formatTaka(reporter.paid), note: `${payouts.length} payments` },
    { label: "Due now", value: formatTaka(reporter.due), note: "Earned minus paid", tone: "text-brand" },
  ];

  return (
    <div className="space-y-10">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <ReporterPhoto name={reporter.name} photoUrl={reporter.photoUrl} sizeClass="h-16 w-16 text-xl" />
          <div>
            <h2 className="font-serif text-2xl font-bold text-ink">{reporter.name}</h2>
            <p className="text-sm text-muted">
              {reporter.designation}
            </p>
            <p className="mt-1 text-sm">
              {reporter.isApproved ? (
                <>
                  <span className="bg-brand px-2 py-1 text-xs font-semibold uppercase tracking-wide text-paper">
                    Monetized Reporter
                  </span>{" "}
                  <span className="font-semibold text-ink">
                    {reporter.payAmount} taka per {reporter.payViews.toLocaleString("en-US")} views
                  </span>
                </>
              ) : (
                <span className="border border-line bg-surface px-2 py-1 text-xs font-semibold uppercase tracking-wide text-ink">
                  Regular Reporter (no pay rate yet)
                </span>
              )}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
          {isAdmin(user) && (
            <Link href={`/admin/reporters?edit=${reporter.profileId}`} className="text-ink hover:underline">
              Change pay rate
            </Link>
          )}
          <Link href="/admin/earnings" className="text-muted hover:underline">
            All monetized reporters
          </Link>
        </div>
      </section>

      <ContactReporter reporterId={reporter.userId} firstName={reporter.name.split(" ")[0]} />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {boxes.map((box) => (
          <StatCard key={box.label} {...box} />
        ))}
      </div>

      <section className="max-w-2xl">
        <SectionTitle title="Record a payment" />
        <PayoutForm key={`${reporter.userId}-${reporter.due}`} reporterId={reporter.userId} due={reporter.due} />
      </section>

      <section>
        <SectionTitle title="Payments made" />
        <PayoutHistory payouts={payouts} />
      </section>

      <section>
        <SectionTitle title="Earning by story" />
        <EarningArticles articles={articles} />
      </section>
    </div>
  );
}
