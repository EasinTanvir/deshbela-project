import { Check } from "lucide-react";

export default function TaskChecklist({ items }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item.id} className="flex items-start gap-3 text-sm text-ink">
          <span
            aria-hidden="true"
            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${item.done ? "border-ok bg-ok text-paper" : "border-line"}`}
          >
            {item.done && <Check className="h-3.5 w-3.5" />}
          </span>
          <span>
            {item.text}
            <span className="sr-only">{item.done ? " (done)" : " (not done)"}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
