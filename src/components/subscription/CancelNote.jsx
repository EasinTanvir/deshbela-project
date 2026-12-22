import { Info } from "lucide-react";
import { CANCEL_NOTE } from "@/lib/subscription/plans";

export default function CancelNote() {
  return (
    <p className="flex gap-2 border-t border-line pt-4 text-xs leading-5 text-muted">
      <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span>
        <span className="font-semibold text-ink">Please note: </span>
        {CANCEL_NOTE}
      </span>
    </p>
  );
}
