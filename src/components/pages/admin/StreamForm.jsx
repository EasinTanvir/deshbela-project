"use client";

import Link from "next/link";
import { useState } from "react";
import { submitStream } from "@/actions/admin/liveActions";
import FormField from "@/components/common/FormField";
import { isoToDhakaInput } from "@/lib/dhakaTime";
import { useActionForm } from "@/lib/forms/useActionForm";
import * as check from "@/lib/forms/rules";

export default function StreamForm({ stream }) {
  const [status, setStatus] = useState("SCHEDULED");
  const startRequired = Boolean(stream) || status === "SCHEDULED";

  const rules = {
    title: check.text({ label: "a title", min: 3, max: 120 }),
    streamUrl: check.webAddress({ required: true }),
    startsAt: { validate: (value) => !startRequired || Boolean(value) || "Please choose when the stream starts." },
  };

  const { errors, pending, fieldProps, onSubmit } = useActionForm({
    action: submitStream,
    prefix: "stream",
    rules,
    initialValues: {
      title: stream ? stream.title : "",
      streamUrl: stream ? stream.streamUrl : "",
      startsAt: stream ? isoToDhakaInput(stream.startsAt) : "",
    },
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {stream && <input type="hidden" name="streamId" value={stream.id} />}

      {errors.form && (
        <p role="alert" className="border border-brand px-3 py-2 text-sm text-brand">
          {errors.form}
        </p>
      )}

      <FormField id="stream-title" label="Stream title" error={errors.title}>
        <input type="text" {...fieldProps("title")} />
      </FormField>

      <FormField id="stream-streamUrl" label="Link of the live stream" error={errors.streamUrl}>
        <input type="url" placeholder="https://www.youtube.com/live/..." {...fieldProps("streamUrl")} />
        <p className="mt-1 text-xs text-muted">Start the broadcast on YouTube or Facebook, then paste its link here. Readers open it from the Live page.</p>
      </FormField>

      {!stream && (
        <fieldset>
          <legend className="mb-2 text-sm font-semibold text-ink">When is it live?</legend>
          <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">
            <label className="flex items-center gap-2 text-sm text-ink">
              <input
                type="radio"
                name="status"
                value="SCHEDULED"
                checked={status === "SCHEDULED"}
                onChange={() => setStatus("SCHEDULED")}
                className="h-4 w-4 accent-brand"
              />
              Schedule it for later
            </label>
            <label className="flex items-center gap-2 text-sm text-ink">
              <input
                type="radio"
                name="status"
                value="LIVE"
                checked={status === "LIVE"}
                onChange={() => setStatus("LIVE")}
                className="h-4 w-4 accent-brand"
              />
              Live right now
            </label>
          </div>
        </fieldset>
      )}

      <FormField id="stream-startsAt" label={startRequired ? "Starts at" : "Starts at (optional)"} error={errors.startsAt}>
        <input type="datetime-local" {...fieldProps("startsAt")} />
        <p className="mt-1 text-xs text-muted">Dhaka time.</p>
      </FormField>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="bg-brand px-6 py-2.5 text-sm font-semibold text-paper hover:bg-brand-dark disabled:opacity-60"
        >
          {pending ? "Saving..." : stream ? "Save changes" : "Add stream"}
        </button>
        {stream && (
          <Link href="/admin/live" className="text-sm text-muted hover:underline">
            Cancel
          </Link>
        )}
      </div>
    </form>
  );
}
