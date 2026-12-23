"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { buyMembership } from "@/actions/user/membershipActions";

export default function PlanCard({ plan, isBestValue }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function handleChoose() {
    const formData = new FormData();
    formData.append("planId", plan.id);

    setPending(true);
    try {
      const result = await buyMembership(formData);
      if (result.status === "error") {
        toast.error(result.message);
        if (result.redirectTo) router.push(result.redirectTo);
        return;
      }
      toast.success(result.message);
      router.push(result.redirectTo);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <article
      className={`flex flex-col border p-6 ${isBestValue ? "border-2 border-ink" : "border-line"}`}
    >
      <p className={`h-4 text-xs font-semibold uppercase tracking-wider ${isBestValue ? "text-brand" : "hidden text-muted sm:block"}`}>
        {isBestValue ? "Best value" : ""}
      </p>
      <h3 className="mt-2 font-serif text-2xl font-bold text-ink">{plan.name}</h3>
      <p className="mt-4">
        <span className="font-serif text-4xl font-bold text-ink">Tk {plan.price}</span>
        <span className="ml-1 text-sm text-muted">/ {plan.durationDays} days</span>
      </p>
      <p className="mt-1 text-sm text-muted">About Tk {plan.pricePerMonth} a month</p>
      <button
        type="button"
        onClick={handleChoose}
        disabled={pending}
        className={`mt-6 block px-4 py-2.5 text-center text-sm font-semibold disabled:opacity-60 ${
          isBestValue ? "bg-brand text-paper hover:bg-brand-dark" : "border border-ink text-ink hover:bg-surface"
        }`}
      >
        {pending ? "Please wait..." : `Choose ${plan.name}`}
      </button>
    </article>
  );
}
