"use client";

import { addUser } from "@/actions/admin/userAccessActions";
import FormField from "@/components/common/FormField";
import { useActionForm } from "@/lib/forms/useActionForm";
import * as check from "@/lib/forms/rules";

const rules = {
  name: check.text({ label: "the name", min: 2, max: 60 }),
  email: check.email(),
  roleId: check.choice("Please choose a role."),
  password: check.strongPassword(),
};

export default function NewUserForm({ roles }) {
  const { errors, pending, fieldProps, onSubmit } = useActionForm({
    action: addUser,
    prefix: "newuser",
    rules,
    initialValues: { roleId: "role-reader" },
    resetOnSuccess: true,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      {errors.form && (
        <p role="alert" className="border border-brand px-3 py-2 text-sm text-brand sm:col-span-2">
          {errors.form}
        </p>
      )}

      <FormField id="newuser-name" label="Full name" error={errors.name}>
        <input type="text" autoComplete="off" {...fieldProps("name")} />
      </FormField>

      <FormField id="newuser-email" label="Email address" error={errors.email}>
        <input type="email" autoComplete="off" {...fieldProps("email")} />
      </FormField>

      <FormField id="newuser-roleId" label="Role" error={errors.roleId}>
        <select {...fieldProps("roleId")}>
          {roles.map((role) => (
            <option key={role.id} value={role.id}>
              {role.name}
            </option>
          ))}
        </select>
      </FormField>

      <FormField id="newuser-password" label="Temporary password" error={errors.password}>
        <input type="password" autoComplete="new-password" {...fieldProps("password", false)} />
      </FormField>

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-paper hover:bg-primary-dark disabled:opacity-60"
        >
          {pending ? "Adding..." : "Add user"}
        </button>
        <p className="mt-2 text-xs text-muted">Tell the person to change this password after the first login.</p>
      </div>
    </form>
  );
}
