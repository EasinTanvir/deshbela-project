export default function PaneButton({ children, onClick, disabled = false, primary = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`px-3 py-1 text-xs font-semibold disabled:opacity-40 ${primary ? "bg-brand text-paper hover:bg-brand-dark" : "border border-ink text-ink hover:bg-ink hover:text-paper"}`}
    >
      {children}
    </button>
  );
}
