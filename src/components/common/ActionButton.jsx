"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

export default function ActionButton({ action, fields = {}, children, className, label, confirmText, busyText, disabled = false, reload = false }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function handleClick() {
    if (confirmText && !window.confirm(confirmText)) return;

    const formData = new FormData();
    Object.entries(fields).forEach(([name, value]) => formData.append(name, value));

    setPending(true);
    try {
      const result = await action(formData);
      if (result.status === "error") {
        toast.error(result.message || "This did not work. Please try again.");
        return;
      }
      if (result.message) toast.success(result.message);
      if (result.redirectTo && reload) {
        setTimeout(() => window.location.assign(result.redirectTo), 400);
        return;
      }
      if (result.redirectTo) router.push(result.redirectTo);
      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <button type="button" onClick={handleClick} disabled={pending || disabled} aria-label={label} className={`${className} disabled:opacity-60`}>
      {pending && busyText ? busyText : children}
    </button>
  );
}
