import { CirclePause } from "lucide-react";

export default function PausedNotice({ hasSubscription }) {
  return (
    <div role="status" className="flex gap-3 rounded-xl border border-warn/30 bg-warn/10 p-4">
      <CirclePause className="mt-0.5 h-5 w-5 shrink-0 text-warn" aria-hidden="true" />
      <div>
        <p className="text-sm font-semibold text-ink">
          {hasSubscription ? "You already have a subscription" : "Subscription features are paused for now"}
        </p>
        <p className="mt-1 text-sm text-muted">
          {hasSubscription
            ? "New subscriptions are paused for a while, but your plan is not affected. Your tools keep working until it ends."
            : "The newsroom has paused new subscriptions for a short time. Please check this page again later."}
        </p>
      </div>
    </div>
  );
}
