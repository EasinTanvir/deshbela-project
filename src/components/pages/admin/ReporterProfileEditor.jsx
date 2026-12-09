"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { submitReporterProfile } from "@/actions/admin/reporterProfileActions";
import FormField from "@/components/common/FormField";

const fieldClass = "w-full border bg-paper px-3 py-2 text-base text-ink outline-none focus:border-ink";

export default function ReporterProfileEditor({ profile, reportersWithoutProfile }) {
  const router = useRouter();
  const [state, setState] = useState({
    status: "idle",
    errors: {},
    values: {
      userId: "",
      designation: profile ? profile.designation : "",
      bio: profile ? profile.bio : "",
      payAmount: profile ? String(profile.payAmount) : "0",
      payViews: profile ? String(profile.payViews) : "1000",
    },
  });
  const [pending, setPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setPending(true);
    try {
      const result = await submitReporterProfile(new FormData(event.currentTarget, event.nativeEvent.submitter));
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
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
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
