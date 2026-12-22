"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { changeAutoRenew } from "@/actions/reporter/subscriptionActions";

export default function AutoRenewSwitch({ initialOn }) {
  const [on, setOn] = useState(initialOn);
  const [pending, setPending] = useState(false);

  async function toggle() {
    const next = !on;
    const formData = new FormData();
    if (next) formData.append("autoRenew", "on");

    setPending(true);
    setOn(next);
    try {
      const result = await changeAutoRenew(formData);
      if (result.status === "error") {
        setOn(!next);
        toast.error(result.message);
        return;
      }
      toast.success(result.message);
    } catch {
      setOn(!next);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="flex items-start justify-between gap-4 rounded-xl border border-line bg-desk/60 p-4">
      <div>
        <p id="auto-renew-label" className="text-sm font-semibold text-ink">
          Auto renew
        </p>
        <p className="mt-1 text-xs leading-5 text-muted">
          {on
            ? "On. In the last 7 days of your cycle you get a reminder and a one-click renew button, so your tools do not stop."
            : "Off. Your plan simply ends after this cycle. Turn it on to renew at the end of the cycle."}
        </p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-labelledby="auto-renew-label"
        onClick={toggle}
        disabled={pending}
        className={`relative mt-0.5 h-6 w-11 shrink-0 rounded-full transition-colors motion-reduce:transition-none disabled:opacity-60 ${on ? "bg-primary" : "bg-line"}`}
      >
        <span
          aria-hidden="true"
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-paper shadow-sm transition-transform motion-reduce:transition-none ${on ? "translate-x-5" : "translate-x-0.5"}`}
        />
      </button>
    </div>
  );
}
