import { CONVERTER_MODES } from "@/lib/banglaConverter/modes";

export default function ModeTabs({ activeId, onChange }) {
  return (
    <div role="tablist" aria-label="Conversion type" className="grid grid-cols-2 border border-ink sm:grid-cols-4">
      {CONVERTER_MODES.map((mode, index) => {
        const isActive = mode.id === activeId;
        return (
          <button
            key={mode.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(mode.id)}
            className={`px-3 py-3 text-sm font-semibold ${index > 0 ? "sm:border-l sm:border-ink" : ""} ${index % 2 === 1 ? "max-sm:border-l max-sm:border-ink" : ""} ${index > 1 ? "max-sm:border-t max-sm:border-ink" : ""} ${isActive ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-surface"}`}
          >
            {mode.label}
          </button>
        );
      })}
    </div>
  );
}
