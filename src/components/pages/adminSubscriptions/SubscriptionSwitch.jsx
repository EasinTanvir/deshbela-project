"use client";

import { CirclePause, CirclePlay } from "lucide-react";
import { toggleSubscriptions } from "@/actions/admin/subscriptionSettingsActions";
import ActionButton from "@/components/common/ActionButton";
import { formatDay } from "@/lib/formatDate";

export default function SubscriptionSwitch({ settings, activeCount }) {
  const open = settings.enabled;
  const Icon = open ? CirclePlay : CirclePause;

  return (
    <section className={`flex flex-col rounded-xl border p-5 ${open ? "border-ok/30 bg-ok/5" : "border-warn/30 bg-warn/10"}`}>
      <div className="flex items-center gap-3">
        <Icon className={`h-8 w-8 shrink-0 ${open ? "text-ok" : "text-warn"}`} strokeWidth={1.5} aria-hidden="true" />
        <h2 className="text-base font-semibold text-ink">{open ? "Subscriptions are open" : "New subscriptions are paused"}</h2>
      </div>
      <p className="mt-3 text-sm leading-6 text-muted">
        {open
          ? "Reporters can buy a monthly or yearly plan from their desk. Pause it for a while if you need to, for example during a price change."
          : `Reporters see a "paused for now" note and cannot buy a plan. The ${activeCount} current subscribers keep every feature until their plan ends, and they can still renew.`}
      </p>
      {settings.updatedBy && settings.updatedAt && (
        <p className="mt-2 text-xs text-muted">
          Last changed by {settings.updatedBy} on {formatDay(settings.updatedAt)}.
        </p>
      )}
      <div className="mt-auto pt-5">
        <ActionButton
          action={toggleSubscriptions}
          confirmText={open ? "Pause new subscriptions? Current subscribers are not affected." : "Open subscriptions again?"}
          busyText="Saving..."
          className={`rounded-lg px-4 py-2.5 text-sm font-semibold ${open ? "border border-warn/40 bg-paper text-warn hover:bg-warn/10" : "bg-ok text-paper hover:bg-ok/90"}`}
        >
          {open ? "Pause subscriptions" : "Turn subscriptions on"}
        </ActionButton>
      </div>
    </section>
  );
}
