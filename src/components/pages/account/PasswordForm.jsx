"use client";

import { changePassword } from "@/actions/user/passwordActions";
import FormField from "@/components/common/FormField";
import { useActionForm } from "@/lib/forms/useActionForm";
import * as check from "@/lib/forms/rules";

const rules = {
  currentPassword: { required: "Please write your current password." },
  newPassword: check.strongPassword(),
  confirmPassword: check.sameAs("newPassword", "The two passwords do not match."),
};

export default function PasswordForm() {
  const { state, values, errors, pending, fieldProps, onSubmit } = useActionForm({
    action: changePassword,
    prefix: "password",
    rules,
    initialValues: {},
    resetOnSuccess: true,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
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
        <input type="password" {...fieldProps("currentPassword", "current-password")} />
      </FormField>
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="password-newPassword" label="New password" error={errors.newPassword}>
          <input type="password" {...fieldProps("newPassword", "new-password")} />
        </FormField>
        <FormField id="password-confirmPassword" label="Confirm new password" error={errors.confirmPassword}>
          <input type="password" {...fieldProps("confirmPassword", "new-password")} />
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
