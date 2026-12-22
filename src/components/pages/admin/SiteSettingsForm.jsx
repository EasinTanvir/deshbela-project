"use client";

import { saveSiteSettings } from "@/actions/admin/siteSettingsActions";
import FormField from "@/components/common/FormField";
import { fieldClass, useActionForm } from "@/lib/forms/useActionForm";
import * as check from "@/lib/forms/rules";
import MediaImage from "@/components/common/MediaImage";

const rules = {
  logo: check.imageFile(),
  name: check.text({ label: "a site name", min: 2, max: 40 }),
  tagline: check.text({ label: "a tagline", max: 80, required: false }),
  copyright: check.text({ label: "the copyright text", min: 2, max: 120 }),
  favicon: check.imageFile(),
  footerNote: check.text({ label: "a footer note", max: 120, required: false }),
  adsensePublisherId: {
    validate: (value) => !value || /^ca-pub-\d{16}$/.test(value.trim()) || "The publisher ID looks like ca-pub- followed by 16 numbers.",
  },
  analyticsId: {
    validate: (value) => !value || /^G-[A-Z0-9]+$/i.test(value.trim()) || "The measurement ID looks like G- followed by letters and numbers.",
  },
};

export default function SiteSettingsForm({ settings }) {
  const { state, values, errors, pending, fieldProps, onSubmit } = useActionForm({
    action: saveSiteSettings,
    prefix: "settings",
    rules,
    initialValues: settings,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8">
      {state.status === "saved" && (
        <p role="status" className="border border-line bg-surface px-3 py-2 text-sm text-ink">
          The site settings have been saved.
        </p>
      )}
      {Object.keys(errors).length > 0 && (
        <p role="alert" className="border border-brand px-3 py-2 text-sm text-brand">
          {errors.form || "Please fix the marked fields below."}
        </p>
      )}

      <fieldset className="space-y-5">
        <legend className="mb-3 border-t-2 border-ink pt-2 font-serif text-xl font-bold text-ink">Site</legend>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField id="settings-name" label="Site name" error={errors.name}>
            <input type="text" {...fieldProps("name")} />
          </FormField>
          <FormField id="settings-tagline" label="Tagline" error={errors.tagline}>
            <input type="text" {...fieldProps("tagline")} />
          </FormField>
        </div>

        {settings.logoUrl && (
          <div className="relative h-16 w-48 border border-line bg-surface">
            <MediaImage file={settings.logoUrl} alt="Current logo" sizes="192px" />
          </div>
        )}

        <FormField id="settings-logo" label={settings.logoUrl ? "Change the logo" : "Logo"} error={errors.logo}>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            {...fieldProps("logo", { bare: true })}
            className={`${fieldClass} ${errors.logo ? "border-brand" : "border-line"} file:mr-3 file:border-0 file:bg-surface file:px-3 file:py-1 file:text-sm file:font-semibold file:text-ink`}
          />
          <p className="mt-1 text-xs text-muted">PNG with a clear background works best. Up to 2 MB.</p>
        </FormField>

        <div className="flex items-start gap-4">
          {settings.faviconUrl && (
            <div className="relative mt-7 h-12 w-12 shrink-0 border border-line bg-surface">
              <MediaImage file={settings.faviconUrl} alt="Current site icon" sizes="48px" />
            </div>
          )}
          <div className="min-w-0 flex-1">
            <FormField id="settings-favicon" label={settings.faviconUrl ? "Change the site icon (favicon)" : "Site icon (favicon)"} error={errors.favicon}>
              <input
                type="file"
                accept="image/png,image/webp"
                {...fieldProps("favicon", { bare: true })}
                className={`${fieldClass} ${errors.favicon ? "border-brand" : "border-line"} file:mr-3 file:border-0 file:bg-surface file:px-3 file:py-1 file:text-sm file:font-semibold file:text-ink`}
              />
              <p className="mt-1 text-xs text-muted">Shown in the browser tab. Use a square PNG, at least 64 x 64. Leave it empty to keep the current icon.</p>
            </FormField>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField id="settings-copyright" label="Copyright text" error={errors.copyright}>
            <input type="text" {...fieldProps("copyright")} />
            <p className="mt-1 text-xs text-muted">Shown at the bottom left of every page, after the year and the site name.</p>
          </FormField>
          <FormField id="settings-footerNote" label="Footer note" error={errors.footerNote}>
            <input type="text" {...fieldProps("footerNote")} />
            <p className="mt-1 text-xs text-muted">Shown at the bottom right of every page. Leave it empty to hide it.</p>
          </FormField>
        </div>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="mb-3 border-t-2 border-ink pt-2 font-serif text-xl font-bold text-ink">Social media links</legend>
        <p className="text-xs text-muted">Shown in the footer. Leave a box empty to hide that link.</p>
        <div className="grid gap-5 sm:grid-cols-2">
          {values.socialLinks.map((link) => (
            <FormField key={link.label} id={`settings-social-${link.label}`} label={link.label} error={errors[`social-${link.label}`]}>
              <input type="url" placeholder="https://" {...fieldProps(`social-${link.label}`, { defaultValue: link.href, rule: check.webAddress() })} />
            </FormField>
          ))}
        </div>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="mb-3 border-t-2 border-ink pt-2 font-serif text-xl font-bold text-ink">Google services</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField id="settings-adsensePublisherId" label="AdSense publisher ID" error={errors.adsensePublisherId}>
            <input type="text" placeholder="ca-pub-" {...fieldProps("adsensePublisherId")} />
          </FormField>
          <FormField id="settings-analyticsId" label="Analytics measurement ID" error={errors.analyticsId}>
            <input type="text" placeholder="G-" {...fieldProps("analyticsId")} />
          </FormField>
        </div>
        <p className="text-xs text-muted">Both IDs are found in the Google AdSense and Google Analytics accounts.</p>
      </fieldset>

      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-paper hover:bg-primary-dark disabled:opacity-60"
      >
        {pending ? "Saving..." : "Save settings"}
      </button>
    </form>
  );
}
