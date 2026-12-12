import LinkPlayer from "@/components/common/LinkPlayer";
import LiveBadge from "@/components/pages/live/LiveBadge";
import { formatDay, formatTime } from "@/lib/formatDate";

export default function LivePlayer({ stream }) {
  if (!stream) {
    return (
      <div className="flex aspect-video flex-col items-center justify-center border border-line bg-surface px-6 text-center">
        <p className="font-serif text-2xl font-bold text-ink">We are not live right now</p>
        <p className="mt-2 text-muted">Come back soon. When we go live, the stream plays here.</p>
      </div>
    );
  }

  return (
    <section aria-label="Live stream">
      <LinkPlayer key={stream.id} link={stream.streamUrl} title={stream.title} />
      <div className="mt-4 border-b border-line pb-5">
        <LiveBadge />
        <h2 className="mt-2 font-serif text-3xl font-bold leading-tight text-ink">{stream.title}</h2>
        <p className="mt-2 text-sm text-muted">
          Started at{" "}
          <time dateTime={stream.startsAt}>
            {formatTime(stream.startsAt)}, {formatDay(stream.startsAt)}
          </time>
        </p>
      </div>
    </section>
  );
}
