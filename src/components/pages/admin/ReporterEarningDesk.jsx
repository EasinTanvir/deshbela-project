import Link from "next/link";
import { notFound } from "next/navigation";
import ReporterPhoto from "@/components/common/ReporterPhoto";
import SectionTitle from "@/components/common/SectionTitle";
import EarningArticles from "@/components/pages/admin/EarningArticles";
import MessageHistory from "@/components/pages/admin/MessageHistory";
import PayoutForm from "@/components/pages/admin/PayoutForm";
import PayoutHistory from "@/components/pages/admin/PayoutHistory";
import ReporterMessageForm from "@/components/pages/admin/ReporterMessageForm";
import { isAdmin, requireEditor } from "@/lib/currentUser";
import { formatTaka } from "@/lib/earnings";
import { getEarningArticles, getMessagesFor, getPayouts, getReporterEarning } from "@/lib/earningsData";
import { isMailReady } from "@/lib/mailer";

export default async function ReporterEarningDesk({ params }) {
  const user = await requireEditor();
  const { id } = await params;
  const reporter = await getReporterEarning(id);
  if (!reporter) notFound();

  const [articles, payouts, messages] = await Promise.all([
    getEarningArticles(reporter.userId, reporter.payAmount, reporter.payViews),
    getPayouts(reporter.userId),
    getMessagesFor(reporter.userId),
  ]);

  const boxes = [
    { label: "Views", value: reporter.views.toLocaleString("en-US"), note: `${reporter.stories} published stories` },
    { label: "Earned", value: formatTaka(reporter.earned), note: "From all views" },
    { label: "Paid", value: formatTaka(reporter.paid), note: `${payouts.length} payments` },
    { label: "Due now", value: formatTaka(reporter.due), note: "Earned minus paid" },
  ];

  return (
    <div className="space-y-10">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <ReporterPhoto name={reporter.name} photoUrl={reporter.photoUrl} sizeClass="h-16 w-16 text-xl" />
          <div>
            <h2 className="font-serif text-2xl font-bold text-ink">{reporter.name}</h2>
            <p className="text-sm text-muted">
              {reporter.designation} · {reporter.email}
            </p>
            <p className="mt-1 text-sm">
              {reporter.isApproved ? (
                <span className="font-semibold text-ink">
                  Approved: {reporter.payAmount} taka per {reporter.payViews.toLocaleString("en-US")} views
                </span>
              ) : (
                <span className="font-semibold text-brand">Not approved for pay yet (rate is 0)</span>
              )}
            </p>
          </div>
        </div>
        <div className="flex gap-4 text-sm font-semibold">
          {isAdmin(user) && (
            <Link href={`/admin/reporters?edit=${reporter.profileId}`} className="text-ink hover:underline">
              Change pay rate
            </Link>
          )}
          <Link href="/admin/earnings" className="text-muted hover:underline">
            All reporters
          </Link>
        </div>
      </section>

      <dl className="grid grid-cols-2 border-l border-t border-line lg:grid-cols-4">
        {boxes.map((box) => (
          <div key={box.label} className="border-b border-r border-line px-4 py-4">
            <dt className="text-sm text-muted">{box.label}</dt>
            <dd className="font-serif text-2xl font-bold text-ink sm:text-3xl">{box.value}</dd>
            <dd className="text-xs text-muted">{box.note}</dd>
          </div>
        ))}
      </dl>

      <div className="grid gap-10 lg:grid-cols-2">
        <section>
          <SectionTitle title="Record a payment" />
          <PayoutForm key={`${reporter.userId}-${reporter.due}`} reporterId={reporter.userId} due={reporter.due} />
        </section>

        <section>
          <SectionTitle title="Send a message" />
          <ReporterMessageForm
            reporterId={reporter.userId}
            firstName={reporter.name.split(" ")[0]}
            due={reporter.due}
            mailReady={isMailReady()}
          />
        </section>
      </div>

      <div className="grid gap-10 lg:grid-cols-2">
        <section>
          <SectionTitle title="Payments made" />
          <PayoutHistory payouts={payouts} />
        </section>

        <section>
          <SectionTitle title="Messages sent" />
          <MessageHistory messages={messages} />
        </section>
      </div>

      <section>
        <SectionTitle title="Earning by story" />
        <EarningArticles articles={articles} />
      </section>
    </div>
  );
}
