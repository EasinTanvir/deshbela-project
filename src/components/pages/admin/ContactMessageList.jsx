import { removeContactMessage } from "@/actions/admin/messageActions";
import formatDate from "@/lib/formatDate";

export default function ContactMessageList({ messages }) {
  if (messages.length === 0) {
    return <p className="border-y border-line py-8 text-center text-muted">There are no messages.</p>;
  }

  return (
    <ul className="divide-y divide-line border-y border-line">
      {messages.map((message) => (
        <li key={message.id} className="py-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-semibold text-ink">{message.subject}</p>
            <time dateTime={message.createdAt} className="text-xs text-muted">
              {formatDate(message.createdAt)}
            </time>
          </div>
          <p className="text-sm text-muted">From {message.name}</p>
          <p className="mt-1 leading-relaxed text-ink">{message.message}</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
            <a href={`mailto:${message.email}`} className="font-semibold text-brand hover:underline">
              Reply to {message.email}
            </a>
            <form action={removeContactMessage}>
              <input type="hidden" name="messageId" value={message.id} />
              <button
                type="submit"
                aria-label={`Delete the message "${message.subject}"`}
                className="text-muted hover:text-ink hover:underline"
              >
                Delete
              </button>
            </form>
          </div>
        </li>
      ))}
    </ul>
  );
}
