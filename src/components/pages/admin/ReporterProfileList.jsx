import Link from "next/link";
import ReporterPhoto from "@/components/common/ReporterPhoto";
import SubscriberBadge from "@/components/subscription/SubscriberBadge";
import { nameToSlug } from "@/lib/articleHelpers";

export default function ReporterProfileList({ profiles }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {profiles.map((profile) => (
        <li key={profile.id} className="flex gap-4 py-4">
          <ReporterPhoto name={profile.name} photoUrl={profile.photoUrl} sizeClass="h-14 w-14 text-lg" />
          <div className="min-w-0 flex-1">
            <p className="flex flex-wrap items-center gap-2 font-serif text-lg font-semibold leading-snug text-ink">
              {profile.name}
              {profile.isSubscriber && <SubscriberBadge />}
            </p>
            {profile.isSubscriber && profile.payAmount <= 0 && (
              <p className="mt-1 text-xs font-semibold text-warn">Subscriber waiting for monetization. Review this profile first.</p>
            )}
            <p className="text-sm text-muted">
              {profile.designation} · {profile.publishedCount} published
              {profile.payAmount > 0 && ` · ${profile.payAmount} taka per ${profile.payViews.toLocaleString("en-US")} views`}
              {!profile.isStillReporter && " · no longer has the Reporter role"}
            </p>
            {profile.payAmount > 0 ? (
              <span className="mt-1 inline-block rounded-full border border-line px-2.5 py-0.5 text-xs font-semibold text-ink">
                Monetized Reporter
              </span>
            ) : (
              <span className="mt-1 inline-block border border-line bg-surface px-2 py-1 text-xs font-semibold uppercase tracking-wide text-ink">
                Regular Reporter
              </span>
            )}
            <p className="mt-1 text-sm leading-relaxed text-ink">{profile.bio}</p>
            <div className="mt-2 flex gap-4 text-sm">
              <Link href={`/admin/reporters?edit=${profile.id}`} className="font-semibold text-ink hover:underline">
                Edit
              </Link>
              <Link href={`/author/${nameToSlug(profile.name)}`} className="text-muted hover:underline">
                Author page
              </Link>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
