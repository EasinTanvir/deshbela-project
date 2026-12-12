import LinkPlayer from "@/components/common/LinkPlayer";
import formatDate from "@/lib/formatDate";
import formatDuration from "@/lib/formatDuration";

export default function EpisodePlayer({ episode, number }) {
  return (
    <section aria-label="Now playing" className="border-2 border-ink p-5 md:p-6">
      <p className="text-xs font-semibold uppercase tracking-wider text-brand">Episode {number}</p>
      <h2 className="mt-1 font-serif text-2xl font-bold leading-tight text-ink md:text-3xl">{episode.title}</h2>
      <p className="mt-2 text-xs text-muted">
        <time dateTime={episode.publishedAt}>{formatDate(episode.publishedAt)}</time>
        {episode.duration > 0 && <> &middot; {formatDuration(episode.duration)}</>}
      </p>

      <div className="mt-5">
        {episode.audioUrl ? (
          <LinkPlayer key={episode.id} link={episode.audioUrl} title={episode.title} />
        ) : (
          <p className="bg-surface px-4 py-3 text-sm text-muted">This episode has no link yet.</p>
        )}
      </div>
    </section>
  );
}
