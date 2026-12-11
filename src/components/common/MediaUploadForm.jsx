"use client";

import FormField from "@/components/common/FormField";
import { fieldClass, useActionForm } from "@/lib/forms/useActionForm";
import * as check from "@/lib/forms/rules";

const rules = {
  file: check.imageFile({ required: true }),
  altText: check.text({ label: "what the photo shows", min: 5, max: 150 }),
  caption: check.text({ label: "a caption", max: 200, required: false }),
};

export default function MediaUploadForm({ action }) {
  const { state, values, errors, pending, fieldProps, onSubmit } = useActionForm({
    action: action,
    prefix: "media",
    rules,
    initialValues: { altText: "", caption: "" },
    resetOnSuccess: true,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {state.status === "saved" && (
        <p role="status" className="border border-line bg-surface px-3 py-2 text-sm text-ink">
          The photo has been uploaded. It can now be used in articles.
        </p>
      )}
      {errors.form && (
        <p role="alert" className="border border-brand px-3 py-2 text-sm text-brand">
          {errors.form}
        </p>
      )}

      <FormField id="media-file" label="Photo" error={errors.file}>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          {...fieldProps("file", { bare: true })}
          className={`${fieldClass} ${errors.file ? "border-brand" : "border-line"} file:mr-3 file:border-0 file:bg-surface file:px-3 file:py-1 file:text-sm file:font-semibold file:text-ink`}
        />
        <p className="mt-1 text-xs text-muted">JPG, PNG or WebP, up to 2 MB.</p>
      </FormField>

      <FormField id="media-altText" label="What does the photo show?" error={errors.altText}>
        <input type="text" {...fieldProps("altText")} />
        <p className="mt-1 text-xs text-muted">Read out to blind readers and shown if the photo does not load.</p>
      </FormField>

      <FormField id="media-caption" label="Caption (optional)" error={errors.caption}>
        <input type="text" {...fieldProps("caption")} />
      </FormField>

      <button
        type="submit"
        disabled={pending}
        className="bg-brand px-6 py-2.5 text-sm font-semibold text-paper hover:bg-brand-dark disabled:opacity-60"
      >
        {pending ? "Uploading..." : "Upload photo"}
      </button>
    </form>
  );
}
