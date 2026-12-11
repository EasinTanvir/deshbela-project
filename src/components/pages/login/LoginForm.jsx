"use client";

import { logIn } from "@/actions/common/loginActions";
import FormField from "@/components/common/FormField";
import { useActionForm } from "@/lib/forms/useActionForm";
import * as check from "@/lib/forms/rules";

const rules = {
  email: check.email(),
  password: { required: "Please write your password." },
};

export default function LoginForm({ from }) {
  const { state, values, errors, pending, fieldProps, onSubmit } = useActionForm({
    action: logIn,
    prefix: "login",
    rules,
    initialValues: {},
    reloadOnRedirect: true,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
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
