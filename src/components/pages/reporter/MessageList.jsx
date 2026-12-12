import { requireReporter } from "@/lib/currentUser";
import { getMessagesFor } from "@/lib/earningsData";
import formatDate from "@/lib/formatDate";

export default async function MessageList() {
  const user = await requireReporter();
  const messages = await getMessagesFor(user.id);

  if (messages.length === 0) {
    return (
      <div className="border-y border-line py-10 text-center">
        <p className="font-serif text-xl font-semibold text-ink">No messages yet</p>
        <p className="mt-1 text-sm text-muted">Messages from the editors about your work and payments will appear here.</p>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-line border-y border-line">
      {messages.map((message) => (
        <li key={message.id} className="py-4">
          <p className="font-serif text-lg font-semibold text-ink">{message.subject}</p>
          <p className="text-xs text-muted">
            From {message.senderName} · <time dateTime={message.createdAt}>{formatDate(message.createdAt)}</time>
          </p>
          <p className="mt-2 whitespace-pre-line leading-relaxed text-ink">{message.body}</p>
          {message.senderEmail && (
            <a
              href={`mailto:${message.senderEmail}?subject=${encodeURIComponent(`Re: ${message.subject}`)}`}
              className="mt-2 inline-block text-sm font-semibold text-brand hover:underline"
            >
              Reply by email
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}
