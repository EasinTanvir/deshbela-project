"use client";

import { startSubscription } from "@/actions/reporter/subscriptionActions";
import ActionButton from "@/components/common/ActionButton";

export default function BuyButton({ plan, label, disabled, highlight }) {
  const look = highlight ? "bg-primary text-paper hover:bg-primary-dark" : "border border-primary text-primary hover:bg-primary-soft";

  return (
    <ActionButton
      action={startSubscription}
      fields={{ plan }}
      reload
      disabled={disabled}
      busyText="Opening the payment page..."
      className={`w-full rounded-lg px-5 py-3 text-sm font-semibold disabled:cursor-not-allowed ${disabled ? "border border-line bg-desk text-muted" : look}`}
    >
      {label}
    </ActionButton>
  );
}
