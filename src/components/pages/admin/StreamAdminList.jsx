import Link from "next/link";
import { changeStreamStatus, removeStream } from "@/actions/admin/liveActions";
import ActionButton from "@/components/common/ActionButton";
import formatDate from "@/lib/formatDate";

const STATUS_LABELS = { LIVE: "Live now", ENDED: "Ended" };

export default function StreamAdminList({ streams }) {
  if (streams.length === 0) {
    return <p className="border-y border-line py-8 text-center text-muted">No stream has been added yet.</p>;
  }

  return (
    <ul className="divide-y divide-line border-y border-line">
      {streams.map((stream) => (
        <li key={stream.id} className="py-4">
          <p className="font-serif text-lg font-semibold leading-snug text-ink">{stream.title}</p>
          <p className="text-sm text-muted">
            <span className={stream.status === "LIVE" ? "font-semibold text-brand" : "font-semibold text-ink"}>
              {STATUS_LABELS[stream.status]}
            </span>{" "}
            · went live <time dateTime={stream.startsAt}>{formatDate(stream.startsAt)}</time>
          </p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold">
            {stream.status !== "LIVE" && (
              <ActionButton
                action={changeStreamStatus}
                fields={{ streamId: stream.id, status: "LIVE" }}
                className="text-primary hover:underline"
                confirmText="Show this stream on the Live page now? The stream that is live now will be ended."
              >
                {stream.status === "ENDED" ? "Show again" : "Go live"}
              </ActionButton>
            )}
            {stream.status === "LIVE" && (
              <ActionButton
                action={changeStreamStatus}
                fields={{ streamId: stream.id, status: "ENDED" }}
                className="text-ink hover:underline"
                confirmText="End this live stream?"
              >
                End stream
              </ActionButton>
            )}
            <Link href={`/admin/live?edit=${stream.id}`} className="text-ink hover:underline">
              Edit
            </Link>
            <a href={stream.streamUrl} target="_blank" rel="noopener noreferrer" className="text-muted hover:underline">
              Open link
            </a>
            <ActionButton
              action={removeStream}
              fields={{ streamId: stream.id }}
              className="text-brand hover:underline"
              confirmText="Delete this stream?"
            >
              Delete
            </ActionButton>
          </div>
        </li>
      ))}
    </ul>
  );
}
