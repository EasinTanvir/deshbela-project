export default function AdminNotice({ message, isWarning = false }) {
  if (!message) return null;

  return (
    <p
      role="status"
      className={`border px-3 py-2 text-sm ${isWarning ? "border-brand text-brand" : "border-line bg-surface text-ink"}`}
    >
      {message}
    </p>
  );
}
