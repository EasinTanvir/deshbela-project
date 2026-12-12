"use client";

import Link from "next/link";
import { submitEpisode } from "@/actions/admin/podcastActions";
import FormField from "@/components/common/FormField";
import { isoToDhakaInput } from "@/lib/dhakaTime";
import formatDuration from "@/lib/formatDuration";
import { useActionForm } from "@/lib/forms/useActionForm";
import * as check from "@/lib/forms/rules";

const rules = {
  title: check.text({ label: "a title", min: 3, max: 120 }),
  audioUrl: check.webAddress({ required: true }),
  length: { validate: (value) => /^\d{1,3}:[0-5]\d$/.test((value || "").trim()) || "Please write the length like 24:30 (minutes:seconds)." },
};

export default function EpisodeForm({ episode }) {
  const { errors, pending, fieldProps, onSubmit } = useActionForm({
    action: submitEpisode,
    prefix: "episode",
    rules,
    initialValues: {
      title: episode ? episode.title : "",
      audioUrl: episode ? episode.audioUrl || "" : "",
      length: episode ? formatDuration(episode.duration) : "",
      publishedAt: episode ? isoToDhakaInput(episode.publishedAt) : "",
    },
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {episode && <input type="hidden" name="episodeId" value={episode.id} />}

      {errors.form && (
        <p role="alert" className="border border-brand px-3 py-2 text-sm text-brand">
          {errors.form}
        </p>
      )}

      <FormField id="episode-title" label="Episode title" error={errors.title}>
        <input type="text" {...fieldProps("title")} />
      </FormField>

      <FormField id="episode-audioUrl" label="Link of the audio file" error={errors.audioUrl}>
        <input type="url" placeholder="https://" {...fieldProps("audioUrl")} />
        <p className="mt-1 text-xs text-muted">
          Upload the episode to your podcast host or file storage, then paste the direct link to the audio file (for example one ending in .mp3).
        </p>
      </FormField>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="episode-length" label="Length (minutes:seconds)" error={errors.length}>
          <input type="text" placeholder="24:30" {...fieldProps("length")} />
        </FormField>

        <FormField id="episode-publishedAt" label="Publish date and time (optional)" error={errors.publishedAt}>
          <input type="datetime-local" {...fieldProps("publishedAt")} />
          <p className="mt-1 text-xs text-muted">Leave empty to publish now. Dhaka time.</p>
        </FormField>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="bg-brand px-6 py-2.5 text-sm font-semibold text-paper hover:bg-brand-dark disabled:opacity-60"
        >
          {pending ? "Saving..." : episode ? "Save changes" : "Add episode"}
        </button>
        {episode && (
          <Link href="/admin/podcasts" className="text-sm text-muted hover:underline">
            Cancel
          </Link>
        )}
      </div>
    </form>
  );
}
