import Link from "next/link";
import { removeEpisode } from "@/actions/admin/podcastActions";
import ActionButton from "@/components/common/ActionButton";
import formatDate from "@/lib/formatDate";
import formatDuration from "@/lib/formatDuration";

export default function EpisodeAdminList({ episodes }) {
  if (episodes.length === 0) {
    return <p className="border-y border-line py-8 text-center text-muted">No episode has been added yet.</p>;
  }

  return (
    <ul className="divide-y divide-line border-y border-line">
      {episodes.map((episode) => (
        <li key={episode.id} className="py-4">
          <p className="font-serif text-lg font-semibold leading-snug text-ink">{episode.title}</p>
          <p className="text-sm text-muted">
            <time dateTime={episode.publishedAt}>{formatDate(episode.publishedAt)}</time> · {formatDuration(episode.duration)}
            {!episode.audioUrl && !episode.audioMediaId && " · no audio link"}
          </p>
          <div className="mt-2 flex gap-4 text-sm font-semibold">
            <Link href={`/admin/podcasts?edit=${episode.id}`} className="text-ink hover:underline">
              Edit
            </Link>
            <ActionButton
              action={removeEpisode}
              fields={{ episodeId: episode.id }}
              className="text-brand hover:underline"
              confirmText="Delete this episode?"
            >
              Delete
            </ActionButton>
          </div>
        </li>
      ))}
    </ul>
  );
}
