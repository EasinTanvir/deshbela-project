"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { changePassword } from "@/actions/user/passwordActions";
import FormField from "@/components/common/FormField";

const fieldClass = "w-full border bg-paper px-3 py-2 text-base text-ink outline-none focus:border-ink";

export default function PasswordForm() {
  const router = useRouter();
  const [state, setState] = useState({ status: "idle", errors: {} });
  const [pending, setPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setPending(true);
    try {
      const result = await changePassword(new FormData(event.currentTarget, event.nativeEvent.submitter));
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
  const { errors } = state;

  function fieldProps(field, autoComplete) {
    return {
      id: `password-${field}`,
      name: field,
      type: "password",
      autoComplete,
      "aria-invalid": errors[field] ? true : undefined,
      "aria-describedby": errors[field] ? `password-${field}-error` : undefined,
      className: `${fieldClass} ${errors[field] ? "border-brand" : "border-line"}`,
    };
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {state.status === "saved" && (
        <p role="status" className="border border-line bg-surface px-3 py-2 text-sm text-ink">
          Your password has been changed.
        </p>
      )}
      {errors.form && (
        <p role="alert" className="border border-brand px-3 py-2 text-sm text-brand">
          {errors.form}
        </p>
      )}

      <FormField id="password-currentPassword" label="Current password" error={errors.currentPassword}>
        <input {...fieldProps("currentPassword", "current-password")} />
      </FormField>
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="password-newPassword" label="New password" error={errors.newPassword}>
          <input {...fieldProps("newPassword", "new-password")} />
        </FormField>
        <FormField id="password-confirmPassword" label="Confirm new password" error={errors.confirmPassword}>
          <input {...fieldProps("confirmPassword", "new-password")} />
        </FormField>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="border border-ink px-6 py-2.5 text-sm font-semibold text-ink hover:bg-surface disabled:opacity-60"
      >
        {pending ? "Changing..." : "Change password"}
      </button>
    </form>
  );
}
