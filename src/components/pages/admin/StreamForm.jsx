"use client";

import Link from "next/link";
import { submitStream } from "@/actions/admin/liveActions";
import FormField from "@/components/common/FormField";
import { useActionForm } from "@/lib/forms/useActionForm";
import * as check from "@/lib/forms/rules";

const rules = {
  title: check.text({ label: "a title", min: 3, max: 120 }),
  streamUrl: check.webAddress({ required: true }),
};

export default function StreamForm({ stream }) {
  const { errors, pending, fieldProps, onSubmit } = useActionForm({
    action: submitStream,
    prefix: "stream",
    rules,
    initialValues: {
      title: stream ? stream.title : "",
      streamUrl: stream ? stream.streamUrl : "",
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
        <input type="url" placeholder="https://" {...fieldProps("streamUrl")} />
        <p className="mt-1 text-xs text-muted">
          Paste any live link: YouTube, Facebook, Vimeo or a direct HLS stream ending in .m3u8. The right player is picked from the link. Links from other sites play here when the site allows it, otherwise they open on the original site. It plays on the Live page as soon as you add it. Adding a new stream ends
          the one that is live now.
        </p>
      </FormField>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-paper hover:bg-primary-dark disabled:opacity-60"
        >
          {pending ? "Saving..." : stream ? "Save changes" : "Go live"}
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
