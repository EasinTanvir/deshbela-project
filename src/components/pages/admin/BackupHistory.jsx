import formatDate from "@/lib/formatDate";

export default function BackupHistory({ logs }) {
  if (logs.length === 0) {
    return <p className="border-y border-line py-8 text-center text-muted">No backup has been made yet.</p>;
  }

  return (
    <ul className="divide-y divide-line border-y border-line">
      {logs.map((log) => (
        <li key={log.id} className="grid gap-1 py-3 sm:grid-cols-12 sm:items-center sm:gap-4">
          <time dateTime={log.createdAt} className="text-sm text-ink sm:col-span-4">
            {formatDate(log.createdAt)}
          </time>
          <span
            className={`text-xs font-semibold uppercase tracking-wide sm:col-span-2 ${
              log.status === "FAILED" ? "text-brand" : "text-ink"
            }`}
          >
            {log.status === "FAILED" ? "Failed" : "Done"}
          </span>
          <span className="truncate text-xs text-muted sm:col-span-6">{log.location}</span>
        </li>
      ))}
    </ul>
  );
}
