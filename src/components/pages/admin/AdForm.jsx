"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { createAdvertisement } from "@/actions/admin/adActions";
import FormField from "@/components/common/FormField";

const fieldClass = "w-full border bg-paper px-3 py-2 text-base text-ink outline-none focus:border-ink";

const emptyAd = {
  title: "",
  type: "IMAGE",
  placement: "",
  targetUrl: "",
  adsenseSlotId: "",
  startDate: "",
  endDate: "",
};

export default function AdForm({ placements }) {
  const router = useRouter();
  const [state, setState] = useState({
    status: "idle",
    errors: {},
    values: emptyAd,
  });
  const [pending, setPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setPending(true);
    try {
      const result = await createAdvertisement(new FormData(event.currentTarget, event.nativeEvent.submitter));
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
  const [type, setType] = useState(values.type);

  function fieldProps(field) {
    return {
      id: `ad-${field}`,
      name: field,
      defaultValue: values[field],
      "aria-invalid": errors[field] ? true : undefined,
      "aria-describedby": errors[field] ? `ad-${field}-error` : undefined,
      className: `${fieldClass} ${errors[field] ? "border-brand" : "border-line"}`,
    };
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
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
              className="h-4 w-4 accent-brand"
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
              className="h-4 w-4 accent-brand"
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
              id="ad-image"
              name="image"
              aria-invalid={errors.image ? true : undefined}
              aria-describedby={errors.image ? "ad-image-error" : undefined}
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
        className="bg-brand px-6 py-2.5 text-sm font-semibold text-paper hover:bg-brand-dark disabled:opacity-60"
      >
        {pending ? "Saving..." : "Add ad"}
      </button>
    </form>
  );
}
