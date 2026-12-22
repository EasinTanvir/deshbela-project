"use client";

import Link from "next/link";
import { submitReporterProfile } from "@/actions/admin/reporterProfileActions";
import FormField from "@/components/common/FormField";
import { useActionForm } from "@/lib/forms/useActionForm";
import * as check from "@/lib/forms/rules";

const rules = {
  designation: check.text({ label: "a job title", min: 3, max: 60 }),
  bio: check.text({ label: "a short bio", min: 20, max: 500 }),
  payAmount: check.number({ min: 0, max: 100000, message: "Please write an amount from 0 to 100000 taka." }),
  payViews: check.number({ min: 1, max: 100000000, whole: true, message: "Please write a whole number of views, at least 1." }),
};

export default function ReporterProfileEditor({ profile, reportersWithoutProfile }) {
  const { state, values, errors, pending, fieldProps, onSubmit } = useActionForm({
    action: submitReporterProfile,
    prefix: "reporter",
    rules,
    initialValues: {
    userId: "",
    designation: profile ? profile.designation : "",
    bio: profile ? profile.bio : "",
    payAmount: profile ? String(profile.payAmount) : "0",
    payViews: profile ? String(profile.payViews) : "1000",
  },
  });

  if (!profile && reportersWithoutProfile.length === 0) {
    return (
      <p className="text-sm text-muted">
        Every reporter already has a profile. To add a new reporter, first give the user the Reporter role in{" "}
        <Link href="/admin/users" className="font-semibold text-primary hover:underline">
          Users and roles
        </Link>
        .
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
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
        <p className="mt-1 text-xs text-muted">Shown on the reporter page. The reporter can change it later.</p>
      </FormField>

      <fieldset>
        <legend className="text-sm font-semibold text-ink">Earning rate</legend>
        <div className="mt-2 grid max-w-md grid-cols-2 gap-4">
          <FormField id="reporter-payAmount" label="Amount (taka)" error={errors.payAmount}>
            <input type="text" inputMode="decimal" {...fieldProps("payAmount")} />
          </FormField>
          <FormField id="reporter-payViews" label="For every (views)" error={errors.payViews}>
            <input type="text" inputMode="numeric" {...fieldProps("payViews")} />
          </FormField>
        </div>
        <p className="mt-1 text-xs text-muted">For example 10 taka for every 100 views. Leave the amount at 0 for no pay.</p>
      </fieldset>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-paper hover:bg-primary-dark disabled:opacity-60"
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
