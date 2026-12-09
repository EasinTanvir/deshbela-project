"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { logIn } from "@/actions/common/loginActions";
import FormField from "@/components/common/FormField";

const initialState = { status: "idle", errors: {}, values: {} };

const fieldClass = "w-full border bg-paper px-3 py-2 text-base text-ink outline-none focus:border-ink";

export default function LoginForm({ from }) {
  const router = useRouter();
  const [state, setState] = useState(initialState);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setPending(true);
    try {
      const result = await logIn(new FormData(event.currentTarget, event.nativeEvent.submitter));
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

  function fieldProps(name, keepValue = true) {
    return {
      id: `login-${name}`,
      name,
      defaultValue: keepValue ? values[name] || "" : undefined,
      "aria-invalid": errors[name] ? true : undefined,
      "aria-describedby": errors[name] ? `login-${name}-error` : undefined,
      className: `${fieldClass} ${errors[name] ? "border-brand" : "border-line"}`,
    };
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <input type="hidden" name="from" value={from} />
      {errors.form && (
        <p role="alert" className="border border-brand px-3 py-2 text-sm text-brand">
          {errors.form}
        </p>
      )}

      <FormField id="login-email" label="Email address" error={errors.email}>
        <input type="email" autoComplete="email" {...fieldProps("email")} />
      </FormField>

      <FormField id="login-password" label="Password" error={errors.password}>
        <input type="password" autoComplete="current-password" {...fieldProps("password", false)} />
      </FormField>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="login-website">Leave this field empty</label>
        <input id="login-website" type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="w-full bg-brand px-6 py-2.5 text-sm font-semibold text-paper hover:bg-brand-dark disabled:opacity-60"
      >
        {pending ? "Logging in..." : "Log in"}
      </button>
    </form>
  );
}
