"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { saveSiteSettings } from "@/actions/admin/siteSettingsActions";
import FormField from "@/components/common/FormField";
import MediaImage from "@/components/common/MediaImage";

const fieldClass = "w-full border bg-paper px-3 py-2 text-base text-ink outline-none focus:border-ink";

export default function SiteSettingsForm({ settings }) {
  const router = useRouter();
  const [state, setState] = useState({
    status: "idle",
    errors: {},
    values: settings,
  });
  const [pending, setPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setPending(true);
    try {
      const result = await saveSiteSettings(new FormData(event.currentTarget, event.nativeEvent.submitter));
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

  function fieldProps(field, defaultValue = values[field]) {
    return {
      id: `settings-${field}`,
      name: field,
      defaultValue,
      "aria-invalid": errors[field] ? true : undefined,
      "aria-describedby": errors[field] ? `settings-${field}-error` : undefined,
      className: `${fieldClass} ${errors[field] ? "border-brand" : "border-line"}`,
    };
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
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
            id="settings-logo"
            name="logo"
            aria-invalid={errors.logo ? true : undefined}
            aria-describedby={errors.logo ? "settings-logo-error" : undefined}
            className={`${fieldClass} ${errors.logo ? "border-brand" : "border-line"} file:mr-3 file:border-0 file:bg-surface file:px-3 file:py-1 file:text-sm file:font-semibold file:text-ink`}
          />
          <p className="mt-1 text-xs text-muted">PNG with a clear background works best. Up to 2 MB.</p>
        </FormField>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="mb-3 border-t-2 border-ink pt-2 font-serif text-xl font-bold text-ink">Social media links</legend>
        <p className="text-xs text-muted">Shown in the footer. Leave a box empty to hide that link.</p>
        <div className="grid gap-5 sm:grid-cols-2">
          {values.socialLinks.map((link) => (
            <FormField key={link.label} id={`settings-social-${link.label}`} label={link.label} error={errors[`social-${link.label}`]}>
              <input type="url" placeholder="https://" {...fieldProps(`social-${link.label}`, link.href)} />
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
        className="bg-brand px-6 py-2.5 text-sm font-semibold text-paper hover:bg-brand-dark disabled:opacity-60"
      >
        {pending ? "Saving..." : "Save settings"}
      </button>
    </form>
  );
}
