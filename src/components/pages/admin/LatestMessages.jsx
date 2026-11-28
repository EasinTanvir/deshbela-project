import formatDate from "@/lib/formatDate";

export default function LatestMessages({ messages }) {
  if (messages.length === 0) return <p className="text-sm text-muted">No messages yet.</p>;

  return (
    <ul className="divide-y divide-line border-y border-line">
      {messages.map((message) => (
        <li key={message.id} className="py-3">
          <p className="truncate text-sm font-semibold text-ink">{message.title}</p>
          <p className="text-xs text-muted">
            {message.kind} · {message.from} · <time dateTime={message.createdAt}>{formatDate(message.createdAt)}</time>
            {message.isNew && <span className="ml-1 font-semibold text-brand">· new</span>}
          </p>
        </li>
      ))}
    </ul>
  );
}
