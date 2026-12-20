export default function ChatLoader() {
  return (
    <div role="status" aria-label="The assistant is typing" className="flex justify-start">
      <div className="flex items-center gap-1.5 border border-line bg-surface px-4 py-3">
        <span className="h-2 w-2 animate-bounce rounded-full bg-muted [animation-delay:-0.3s]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-muted [animation-delay:-0.15s]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-muted" />
      </div>
    </div>
  );
}
