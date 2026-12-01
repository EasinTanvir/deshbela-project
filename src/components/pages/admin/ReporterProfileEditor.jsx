"use client";

import Link from "next/link";
import { useActionState } from "react";
import { submitReporterProfile } from "@/actions/reporterAdminActions";
import FormField from "@/components/common/FormField";

const fieldClass = "w-full border bg-paper px-3 py-2 text-base text-ink outline-none focus:border-ink";

export default function ReporterProfileEditor({ profile, reportersWithoutProfile }) {
  const [state, formAction, pending] = useActionState(submitReporterProfile, {
    status: "idle",
    round: 0,
    errors: {},
    values: {
      userId: "",
      designation: profile ? profile.designation : "",
      bio: profile ? profile.bio : "",
      payPer100Views: profile ? String(profile.payPer100Views) : "0",
    },
  });
  const { errors, values } = state;

  function fieldProps(field) {
    return {
      id: `reporter-${field}`,
      name: field,
      defaultValue: values[field],
      "aria-invalid": errors[field] ? true : undefined,
      "aria-describedby": errors[field] ? `reporter-${field}-error` : undefined,
      className: `${fieldClass} ${errors[field] ? "border-brand" : "border-line"}`,
    };
  }

  if (!profile && reportersWithoutProfile.length === 0) {
    return (
      <p className="text-sm text-muted">
        Every reporter already has a profile. To add a new reporter, first give the user the Reporter role in{" "}
        <Link href="/admin/users" className="font-semibold text-brand hover:underline">
          Users and roles
        </Link>
        .
      </p>
    );
  }

  return (
    <form key={state.round} action={formAction} noValidate className="space-y-5">
      {profile && <input type="hidden" name="profileId" value={profile.id} />}

      {errors.form && (
        <p role="alert" className="border border-brand px-3 py-2 text-sm text-brand">
          {errors.form}
        </p>
      )}

      {profile ? (
        <p className="font-semibold text-ink">{profile.name}</p>
      ) : (
        <FormField id="reporter-userId" label="Reporter" error={errors.userId}>
          <select {...fieldProps("userId")}>
            <option value="">Choose a reporter</option>
            {reportersWithoutProfile.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name}
              </option>
            ))}
          </select>
        </FormField>
      )}

      <FormField id="reporter-designation" label="Job title" error={errors.designation}>
        <input type="text" {...fieldProps("designation")} />
      </FormField>

      <FormField id="reporter-bio" label="Bio" error={errors.bio}>
        <textarea rows={4} {...fieldProps("bio")} />
        <p className="mt-1 text-xs text-muted">Shown on the author page. The reporter can change it later.</p>
      </FormField>

      <FormField id="reporter-payPer100Views" label="Pay per 100 views (taka)" error={errors.payPer100Views}>
        <div className="max-w-40">
          <input type="text" inputMode="decimal" {...fieldProps("payPer100Views")} />
        </div>
        <p className="mt-1 text-xs text-muted">
          The reporter earns this much for every 100 views on their published stories. Leave 0 for no pay.
        </p>
      </FormField>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="bg-brand px-6 py-2.5 text-sm font-semibold text-paper hover:bg-brand-dark disabled:opacity-60"
        >
          {pending ? "Saving..." : profile ? "Save changes" : "Create profile"}
        </button>
        {profile && (
          <Link href="/admin/reporters" className="text-sm text-muted hover:underline">
            Cancel
          </Link>
        )}
      </div>
    </form>
  );
}
