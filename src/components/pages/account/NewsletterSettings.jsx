"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { saveNotificationSettings } from "@/actions/user/notificationActions";

export default function NewsletterSettings({ email, isSubscribed }) {
  const router = useRouter();
  const [state, setState] = useState({
    status: "idle",
    newsletter: isSubscribed,
    message: "",
  });
  const [pending, setPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setPending(true);
    try {
      const result = await saveNotificationSettings(new FormData(event.currentTarget, event.nativeEvent.submitter));
      setState((current) => ({ ...current, ...result, errors: result.errors || {} }));
      if (result.status === "error") {
        toast.error(result.message || "Please check the form and try again.");
        return;
      }
      toast.success(result.message || "Saved.");
      if (result.redirectTo) router.push(result.redirectTo);
      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {state.message && (
        <p
          role={state.status === "error" ? "alert" : "status"}
          className={`border px-3 py-2 text-sm ${
            state.status === "error" ? "border-brand text-brand" : "border-line bg-surface text-ink"
          }`}
        >
          {state.message}
        </p>
      )}

      <label className="flex items-start gap-3">
        <input
          type="checkbox"
          name="newsletter"
          defaultChecked={state.newsletter}
          className="mt-1 h-4 w-4 accent-primary"
        />
        <span>
          <span className="block font-semibold text-ink">Morning newsletter</span>
          <span className="block text-sm text-muted">
            The top stories of the day, sent every morning at 7 am to {email}.
          </span>
        </span>
      </label>

      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-paper hover:bg-primary-dark disabled:opacity-60"
      >
        {pending ? "Saving..." : "Save settings"}
      </button>
    </form>
  );
}
