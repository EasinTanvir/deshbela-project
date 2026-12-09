"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { updateProfile } from "@/actions/user/profileActions";
import FormField from "@/components/common/FormField";

const fieldClass = "w-full border bg-paper px-3 py-2 text-base text-ink outline-none focus:border-ink";

export default function ProfileForm({ name, email }) {
  const router = useRouter();
  const [state, setState] = useState({
    status: "idle",
    errors: {},
    values: { name, email },
  });
  const [pending, setPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setPending(true);
    try {
      const result = await updateProfile(new FormData(event.currentTarget, event.nativeEvent.submitter));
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
  const { errors, values } = state;

  function fieldProps(field) {
    return {
      id: `profile-${field}`,
      name: field,
      defaultValue: values[field] || "",
      "aria-invalid": errors[field] ? true : undefined,
      "aria-describedby": errors[field] ? `profile-${field}-error` : undefined,
      className: `${fieldClass} ${errors[field] ? "border-brand" : "border-line"}`,
    };
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {state.status === "saved" && (
        <p role="status" className="border border-line bg-surface px-3 py-2 text-sm text-ink">
          Your details have been saved.
        </p>
      )}
      {errors.form && (
        <p role="alert" className="border border-brand px-3 py-2 text-sm text-brand">
          {errors.form}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="profile-name" label="Full name" error={errors.name}>
          <input type="text" autoComplete="name" {...fieldProps("name")} />
        </FormField>
        <FormField id="profile-email" label="Email address" error={errors.email}>
          <input type="email" autoComplete="email" {...fieldProps("email")} />
        </FormField>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="bg-brand px-6 py-2.5 text-sm font-semibold text-paper hover:bg-brand-dark disabled:opacity-60"
      >
        {pending ? "Saving..." : "Save details"}
      </button>
    </form>
  );
}
