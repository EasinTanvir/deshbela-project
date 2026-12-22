import Link from "next/link";
import ReporterPhoto from "@/components/common/ReporterPhoto";
import SubscriberBadge from "@/components/subscription/SubscriberBadge";
import { formatTaka } from "@/lib/earnings";
import { formatDay } from "@/lib/formatDate";
import { planName, RENEW_WINDOW_DAYS } from "@/lib/subscription/plans";

function endLabel(subscriber) {
  if (!subscriber.isActive) return <span className="text-muted">Ended {formatDay(subscriber.endsAt)}</span>;
  const tone = subscriber.daysLeft <= RENEW_WINDOW_DAYS ? "text-warn" : "text-ink";
  return (
    <span className={tone}>
      {formatDay(subscriber.endsAt)}
      <span className="block text-xs text-muted">{subscriber.daysLeft} days left</span>
    </span>
  );
}

export default function SubscriberTable({ subscribers, query }) {
  if (subscribers.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-line py-10 text-center text-sm text-muted">
        {query ? `No subscribed reporter matches "${query}".` : "No reporter in this list yet."}
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-line">
      <table className="w-full min-w-[46rem] text-left text-sm">
        <thead className="bg-desk/60">
          <tr className="text-xs text-muted">
            <th scope="col" className="px-4 py-3 font-medium">Reporter</th>
            <th scope="col" className="px-4 py-3 font-medium">Plan</th>
            <th scope="col" className="px-4 py-3 font-medium">Ends on</th>
            <th scope="col" className="px-4 py-3 font-medium">Auto renew</th>
            <th scope="col" className="px-4 py-3 text-right font-medium">Paid in total</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {subscribers.map((subscriber) => (
            <tr key={subscriber.id}>
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <ReporterPhoto name={subscriber.name} photoUrl={subscriber.photoUrl} sizeClass="h-9 w-9 text-sm" />
                  <div className="min-w-0">
                    <Link href={`/admin/subscriptions/${subscriber.userId}`} className="font-semibold text-ink hover:text-primary">
                      {subscriber.name}
                    </Link>
                    <p className="truncate text-xs text-muted">{subscriber.email}</p>
                  </div>
                  {subscriber.isActive && <SubscriberBadge className="hidden md:inline-flex" />}
                </div>
              </td>
              <td className="px-4 py-3 text-ink">
                {planName(subscriber.plan)}
                <span className="block text-xs text-muted">since {formatDay(subscriber.startsAt)}</span>
              </td>
              <td className="px-4 py-3">{endLabel(subscriber)}</td>
              <td className="px-4 py-3">
                <span className={`text-xs font-semibold ${subscriber.autoRenew ? "text-ok" : "text-muted"}`}>{subscriber.autoRenew ? "On" : "Off"}</span>
              </td>
              <td className="px-4 py-3 text-right font-semibold tabular-nums text-ink">{formatTaka(subscriber.totalPaid)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
