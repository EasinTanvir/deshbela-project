import { Crown } from "lucide-react";

export default function SubscriberBadge({ className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-warn/30 bg-warn/10 px-2.5 py-0.5 text-xs font-semibold text-warn ${className}`}
    >
      <Crown className="h-3.5 w-3.5" aria-hidden="true" />
      Subscriber
    </span>
  );
}
