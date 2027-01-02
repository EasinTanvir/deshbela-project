"use client";

import { applyAsReporter } from "@/actions/user/reporterApplicationActions";
import FormField from "@/components/common/FormField";
import { fieldClass, useActionForm } from "@/lib/forms/useActionForm";
import * as check from "@/lib/forms/rules";

const rules = {
  phone: check.phone(),
  topics: check.text({ label: "the topics you cover", min: 3, max: 120 }),
  bio: check.text({ label: "a few lines about yourself", min: 50, max: 600 }),
  cvLink: check.webAddress({ required: true }),
  sampleLink: check.webAddress(),
  photo: check.imageFile(),
};

export default function ApplicationForm() {
  const { errors, pending, fieldProps, onSubmit } = useActionForm({
    action: applyAsReporter,
    prefix: "apply",
    rules,
    initialValues: {},
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {errors.form && (
        <p role="alert" className="border border-brand px-3 py-2 text-sm text-brand">
          {errors.form}
        </p>
      )}

      <FormField id="apply-phone" label="Phone number" error={errors.phone}>
        <input type="tel" autoComplete="tel" {...fieldProps("phone")} />
      </FormField>

      <FormField id="apply-topics" label="What will you write about?" error={errors.topics}>
        <input type="text" autoComplete="off" {...fieldProps("topics")} />
        <p id="apply-topics-hint" className="mt-1 text-xs text-muted">
          For example: city news, sports, education.
        </p>
      </FormField>

      <FormField id="apply-bio" label="About you" error={errors.bio}>
        <textarea rows={6} {...fieldProps("bio")} />
        <p id="apply-bio-hint" className="mt-1 text-xs text-muted">
          Your work, your experience and why you want to write for us. Between 50 and 600 letters.
        </p>
      </FormField>

      <FormField id="apply-cvLink" label="Link to your CV" error={errors.cvLink}>
        <input type="url" autoComplete="off" placeholder="https://" {...fieldProps("cvLink")} />
        <p id="apply-cvLink-hint" className="mt-1 text-xs text-muted">
          A Google Drive link is recommended, but any link works. Make sure anyone with the link can view it.
        </p>
      </FormField>

      <FormField id="apply-sampleLink" label="Link to your previous article or post (optional)" error={errors.sampleLink}>
        <input type="url" autoComplete="off" placeholder="https://" {...fieldProps("sampleLink")} />
        <p id="apply-sampleLink-hint" className="mt-1 text-xs text-muted">
          An article or post you wrote before, if you have one.
        </p>
      </FormField>

      <FormField id="apply-photo" label="Your photo (optional)" error={errors.photo}>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          {...fieldProps("photo", { bare: true })}
          className={`${fieldClass} ${errors.photo ? "border-brand" : "border-line"} file:mr-3 file:border-0 file:bg-surface file:px-3 file:py-1 file:text-sm file:font-semibold file:text-ink`}
        />
        <p id="apply-photo-hint" className="mt-1 text-xs text-muted">
          A clear photo of your face. JPG, PNG or WebP, up to 2 MB.
        </p>
      </FormField>

      <button
        type="submit"
        disabled={pending}
        className="bg-brand px-6 py-2.5 text-sm font-semibold text-paper hover:bg-brand-dark disabled:opacity-60"
      >
        {pending ? "Sending..." : "Send application"}
      </button>
    </form>
  );
}
