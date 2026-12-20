export default function QuickActions({ actions, disabled, onPick }) {
  return (
    <div className="flex flex-wrap gap-2 border-t border-line px-4 py-3">
      {actions.map((item) => (
        <button
          key={item.id}
          type="button"
          disabled={disabled}
          onClick={() => onPick(item)}
          className="border border-ink px-2.5 py-1 text-xs font-semibold text-ink hover:bg-ink hover:text-paper disabled:opacity-50"
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
