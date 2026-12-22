"use client";

import Link from "next/link";
import { submitEpisode } from "@/actions/admin/podcastActions";
import FormField from "@/components/common/FormField";
import { useActionForm } from "@/lib/forms/useActionForm";
import * as check from "@/lib/forms/rules";

const rules = {
  title: check.text({ label: "a title", min: 3, max: 120 }),
  audioUrl: check.webAddress({ required: true }),
};

export default function EpisodeForm({ episode }) {
  const { errors, pending, fieldProps, onSubmit } = useActionForm({
    action: submitEpisode,
    prefix: "episode",
    rules,
    initialValues: {
      title: episode ? episode.title : "",
      audioUrl: episode ? episode.audioUrl || "" : "",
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

      <FormField id="episode-audioUrl" label="Link of the audio or video" error={errors.audioUrl}>
        <input type="url" placeholder="https://" {...fieldProps("audioUrl")} />
        <p className="mt-1 text-xs text-muted">
          Paste any link: YouTube, Facebook, Vimeo, Spotify, a direct audio or video file, or any other page. It plays here when the site allows it, otherwise it opens on the original site.
        </p>
      </FormField>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-paper hover:bg-primary-dark disabled:opacity-60"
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
