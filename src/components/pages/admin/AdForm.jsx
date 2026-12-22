"use client";

import { useState } from "react";
import { createAdvertisement } from "@/actions/admin/adActions";
import FormField from "@/components/common/FormField";
import { fieldClass, useActionForm } from "@/lib/forms/useActionForm";
import * as check from "@/lib/forms/rules";

const emptyAd = {
  title: "",
  type: "IMAGE",
  placement: "",
  targetUrl: "",
  adsenseSlotId: "",
  startDate: "",
  endDate: "",
};

const baseRules = {
  title: check.text({ label: "a name", min: 3, max: 80 }),
  placement: check.choice("Please choose a place."),
  startDate: check.choice("Please choose the first day."),
  endDate: {
    validate: (value, values) => {
      if (!value) return "Please choose the last day.";
      return !values.startDate || value >= values.startDate || "The last day must be after the first day.";
    },
  },
};

export default function AdForm({ placements }) {
  const [type, setType] = useState("IMAGE");
  const rules = {
    ...baseRules,
    image: check.imageFile({ required: type === "IMAGE" }),
    targetUrl: check.webAddress({ required: true }),
    adsenseSlotId: { validate: (value) => /^\d{6,20}$/.test((value || "").trim()) || "Please write the ad slot number from Google AdSense." },
  };
  const { state, values, errors, pending, fieldProps, onSubmit } = useActionForm({
    action: createAdvertisement,
    prefix: "ad",
    rules,
    initialValues: emptyAd,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {Object.keys(errors).length > 0 && (
        <p role="alert" className="border border-brand px-3 py-2 text-sm text-brand">
          {errors.form || "Please fix the marked fields below."}
        </p>
      )}

      <FormField id="ad-title" label="Name of the ad" error={errors.title}>
        <input type="text" {...fieldProps("title")} />
        <p className="mt-1 text-xs text-muted">Only staff see this name. For example the advertiser and campaign.</p>
      </FormField>

      <fieldset>
        <legend className="mb-2 text-sm font-semibold text-ink">Kind of ad</legend>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">
          <label className="flex items-center gap-2 text-sm text-ink">
            <input
              type="radio"
              name="type"
              value="IMAGE"
              checked={type === "IMAGE"}
              onChange={() => setType("IMAGE")}
              className="h-4 w-4 accent-primary"
            />
            Banner image from an advertiser
          </label>
          <label className="flex items-center gap-2 text-sm text-ink">
            <input
              type="radio"
              name="type"
              value="ADSENSE"
              checked={type === "ADSENSE"}
              onChange={() => setType("ADSENSE")}
              className="h-4 w-4 accent-primary"
            />
            Google AdSense
          </label>
        </div>
      </fieldset>

      <FormField id="ad-placement" label="Where it is shown" error={errors.placement}>
        <select {...fieldProps("placement")}>
          <option value="">Choose a place</option>
          {placements.map((placement) => (
            <option key={placement.id} value={placement.id}>
              {placement.name} ({placement.size})
            </option>
          ))}
        </select>
      </FormField>

      {type === "IMAGE" ? (
        <>
          <FormField id="ad-image" label="Banner image" error={errors.image}>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              {...fieldProps("image", { bare: true })}
              className={`${fieldClass} ${errors.image ? "border-brand" : "border-line"} file:mr-3 file:border-0 file:bg-surface file:px-3 file:py-1 file:text-sm file:font-semibold file:text-ink`}
            />
            <p className="mt-1 text-xs text-muted">JPG, PNG or WebP, up to 2 MB, in the size of the chosen place.</p>
          </FormField>

          <FormField id="ad-targetUrl" label="Opens this web address when clicked" error={errors.targetUrl}>
            <input type="url" placeholder="https://" {...fieldProps("targetUrl")} />
          </FormField>
        </>
      ) : (
        <FormField id="ad-adsenseSlotId" label="AdSense ad slot number" error={errors.adsenseSlotId}>
          <input type="text" inputMode="numeric" {...fieldProps("adsenseSlotId")} />
          <p className="mt-1 text-xs text-muted">
            The publisher ID is set once in Site settings. Each ad place has its own slot number.
          </p>
        </FormField>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="ad-startDate" label="First day" error={errors.startDate}>
          <input type="date" {...fieldProps("startDate")} />
        </FormField>
        <FormField id="ad-endDate" label="Last day" error={errors.endDate}>
          <input type="date" {...fieldProps("endDate")} />
        </FormField>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-paper hover:bg-primary-dark disabled:opacity-60"
      >
        {pending ? "Saving..." : "Add ad"}
      </button>
    </form>
  );
}
