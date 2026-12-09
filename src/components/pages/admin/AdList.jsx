import { removeAdvertisement, toggleAdvertisement } from "@/actions/admin/adActions";
import MediaImage from "@/components/common/MediaImage";
import { formatDay } from "@/lib/formatDate";

export default function AdList({ ads }) {
  if (ads.length === 0) {
    return <p className="border-y border-line py-8 text-center text-muted">There are no ads yet.</p>;
  }

  return (
    <ul className="divide-y divide-line border-y border-line">
      {ads.map((ad) => (
        <li key={ad.id} className="grid gap-3 py-4 sm:grid-cols-12 sm:gap-4">
          <div className="sm:col-span-3">
            {ad.type === "IMAGE" && ad.imageUrl ? (
              <div className="relative aspect-[3/1] border border-line bg-surface">
                <MediaImage file={ad.imageUrl} alt={`Banner for ${ad.title}`} sizes="200px" />
              </div>
            ) : (
              <div className="flex aspect-[3/1] items-center justify-center border border-line bg-surface text-xs text-muted">
                Google AdSense
              </div>
            )}
          </div>
          <div className="min-w-0 sm:col-span-6">
            <p className="font-semibold text-ink">
              {ad.title}
              {ad.status === "PAUSED" && (
                <span className="ml-2 text-xs font-semibold uppercase tracking-wide text-brand">Paused</span>
              )}
            </p>
            <p className="text-sm text-muted">{ad.placementName}</p>
            <p className="text-xs text-muted">
              <time dateTime={ad.startDate}>{formatDay(ad.startDate)}</time> to{" "}
              <time dateTime={ad.endDate}>{formatDay(ad.endDate)}</time>
            </p>
            {ad.targetUrl && <p className="truncate text-xs text-muted">Opens {ad.targetUrl}</p>}
            {ad.adsenseSlotId && <p className="text-xs text-muted">Slot {ad.adsenseSlotId}</p>}
          </div>
          <div className="flex items-start gap-4 text-sm sm:col-span-3 sm:justify-end">
            <form action={toggleAdvertisement}>
              <input type="hidden" name="adId" value={ad.id} />
              <input type="hidden" name="status" value={ad.status === "PAUSED" ? "ACTIVE" : "PAUSED"} />
              <button type="submit" className="font-semibold text-ink hover:underline">
                {ad.status === "PAUSED" ? "Run again" : "Pause"}
              </button>
            </form>
            <form action={removeAdvertisement}>
              <input type="hidden" name="adId" value={ad.id} />
              <button
                type="submit"
                aria-label={`Remove the ad ${ad.title}`}
                className="font-semibold text-brand hover:underline"
              >
                Remove
              </button>
            </form>
          </div>
        </li>
      ))}
    </ul>
  );
}
