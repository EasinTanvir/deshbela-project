"use client";

import { saveReporterProfile } from "@/actions/reporter/profileActions";
import FormField from "@/components/common/FormField";
import { fieldClass, useActionForm } from "@/lib/forms/useActionForm";
import * as check from "@/lib/forms/rules";

const rules = {
  photo: check.imageFile(),
  bio: check.text({ label: "a short bio", min: 30, max: 400 }),
};

export default function ReporterProfileForm({ bio }) {
  const { state, values, errors, pending, fieldProps, onSubmit } = useActionForm({
    action: saveReporterProfile,
    prefix: "profile",
    rules,
    initialValues: { bio },
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {state.status === "saved" && (
        <p role="status" className="border border-line bg-surface px-3 py-2 text-sm text-ink">
          Your profile has been saved. Readers see it on your reporter page.
        </p>
      )}
      {errors.form && (
        <p role="alert" className="border border-brand px-3 py-2 text-sm text-brand">
          {errors.form}
        </p>
      )}

      <FormField id="profile-bio" label="About you" error={errors.bio}>
        <textarea
          rows={5}
          {...fieldProps("bio")}
        />
        <p id="profile-bio-hint" className="mt-1 text-xs text-muted">
          A few lines about what you cover. Between 30 and 400 letters.
        </p>
      </FormField>

      <FormField id="profile-photo" label="New photo (optional)" error={errors.photo}>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          {...fieldProps("photo", { bare: true })}
          className={`${fieldClass} ${errors.photo ? "border-brand" : "border-line"} file:mr-3 file:border-0 file:bg-surface file:px-3 file:py-1 file:text-sm file:font-semibold file:text-ink`}
        />
        <p id="profile-photo-hint" className="mt-1 text-xs text-muted">
          A clear photo of your face. JPG, PNG or WebP, up to 2 MB.
        </p>
      </FormField>

      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-paper hover:bg-primary-dark disabled:opacity-60"
      >
        {pending ? "Saving..." : "Save profile"}
      </button>
    </form>
  );
}
