"use client";

import { saveSeoSettings } from "@/actions/admin/seoActions";
import FormField from "@/components/common/FormField";
import { fieldClass, useActionForm } from "@/lib/forms/useActionForm";
import * as check from "@/lib/forms/rules";
import MediaImage from "@/components/common/MediaImage";

const rules = {
  shareImage: check.imageFile(),
  siteTitle: check.text({ label: "a site title", min: 3, max: 60 }),
  description: check.text({ label: "a description", min: 50, max: 160 }),
  googleNewsName: check.text({ label: "the publication name", min: 2, max: 40 }),
  googleNewsLanguage: {
    validate: (value) => /^[a-z]{2}$/.test((value || "").trim()) || "Please write a two-letter language code, such as en or bn.",
  },
};

export default function SeoForm({ settings }) {
  const { state, values, errors, pending, fieldProps, onSubmit } = useActionForm({
    action: saveSeoSettings,
    prefix: "seo",
    rules,
    initialValues: settings,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8">
      {state.status === "saved" && (
        <p role="status" className="border border-line bg-surface px-3 py-2 text-sm text-ink">
          The SEO settings have been saved.
        </p>
      )}
      {Object.keys(errors).length > 0 && (
        <p role="alert" className="border border-brand px-3 py-2 text-sm text-brand">
          {errors.form || "Please fix the marked fields below."}
        </p>
      )}

      <fieldset className="space-y-5">
        <legend className="mb-3 border-t-2 border-ink pt-2 font-serif text-xl font-bold text-ink">Search engines</legend>

        <FormField id="seo-siteTitle" label="Site title" error={errors.siteTitle}>
          <input type="text" {...fieldProps("siteTitle")} />
          <p className="mt-1 text-xs text-muted">Shown on Google for the home page. Up to 60 letters.</p>
        </FormField>

        <FormField id="seo-description" label="Default meta description" error={errors.description}>
          <textarea rows={3} {...fieldProps("description")} />
          <p className="mt-1 text-xs text-muted">Used on pages that have no description of their own. 50 to 160 letters.</p>
        </FormField>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="mb-3 border-t-2 border-ink pt-2 font-serif text-xl font-bold text-ink">Social media preview</legend>

        {settings.shareImage && (
          <div className="relative aspect-[1200/630] max-w-sm border border-line bg-surface">
            <MediaImage file={settings.shareImage} alt="Current preview image" sizes="384px" />
          </div>
        )}

        <FormField id="seo-shareImage" label={settings.shareImage ? "Change the preview image" : "Preview image"} error={errors.shareImage}>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            {...fieldProps("shareImage", { bare: true })}
            className={`${fieldClass} ${errors.shareImage ? "border-brand" : "border-line"} file:mr-3 file:border-0 file:bg-surface file:px-3 file:py-1 file:text-sm file:font-semibold file:text-ink`}
          />
          <p className="mt-1 text-xs text-muted">
            Shown when a page without its own photo is shared on Facebook or X. 1200 x 630 works best. Up to 2 MB.
          </p>
        </FormField>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="mb-3 border-t-2 border-ink pt-2 font-serif text-xl font-bold text-ink">Google News</legend>

        <label className="flex items-center gap-2 text-sm text-ink">
          <input type="checkbox" name="inGoogleNews" defaultChecked={values.inGoogleNews} className="h-4 w-4 accent-primary" />
          Make the news sitemap for Google News
        </label>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField id="seo-googleNewsName" label="Publication name" error={errors.googleNewsName}>
            <input type="text" {...fieldProps("googleNewsName")} />
          </FormField>
          <FormField id="seo-googleNewsLanguage" label="Language code" error={errors.googleNewsLanguage}>
            <input type="text" maxLength={2} {...fieldProps("googleNewsLanguage")} />
          </FormField>
        </div>
        <p className="text-xs text-muted">The name must be the same as in the Google Publisher Center.</p>
      </fieldset>

      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-paper hover:bg-primary-dark disabled:opacity-60"
      >
        {pending ? "Saving..." : "Save SEO settings"}
      </button>
    </form>
  );
}
