import formatDate from "@/lib/formatDate";

export default function MessageHistory({ messages }) {
  if (messages.length === 0) {
    return <p className="border-y border-line py-6 text-center text-sm text-muted">No message has been sent to this reporter.</p>;
  }

  return (
    <ul className="divide-y divide-line border-y border-line">
      {messages.map((message) => (
        <li key={message.id} className="py-3">
          <p className="font-semibold text-ink">{message.subject}</p>
          <p className="text-xs text-muted">
            <time dateTime={message.createdAt}>{formatDate(message.createdAt)}</time> · from {message.senderName} ·{" "}
            {message.emailed ? "emailed" : "saved only"}
          </p>
          <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-ink">{message.body}</p>
        </li>
      ))}
    </ul>
  );
}
