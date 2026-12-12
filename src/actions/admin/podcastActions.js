"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser, isEditorOrAdmin } from "@/lib/currentUser";
import { dhakaInputToIso } from "@/lib/dhakaTime";
import { deleteEpisode, getEpisodeForAdmin, saveEpisode } from "@/lib/podcastAdminData";

const LENGTH_PATTERN = /^(\d{1,3}):([0-5]\d)$/;

function readText(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function isWebAddress(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

async function isAllowed() {
  const user = await getCurrentUser();
  return Boolean(user && isEditorOrAdmin(user));
}

export async function submitEpisode(formData) {
  const values = {
    episodeId: readText(formData, "episodeId"),
    title: readText(formData, "title"),
    audioUrl: readText(formData, "audioUrl"),
    length: readText(formData, "length"),
    publishedAt: readText(formData, "publishedAt"),
  };

  if (!(await isAllowed())) return { status: "error", errors: { form: "You are not allowed to do this." }, values };

  const errors = {};
  if (values.title.length < 3 || values.title.length > 120) errors.title = "Please write a title between 3 and 120 letters.";
  if (!isWebAddress(values.audioUrl)) errors.audioUrl = "Please write the full link of the audio file, starting with https://";

  const lengthMatch = LENGTH_PATTERN.exec(values.length);
  if (!lengthMatch) errors.length = "Please write the length like 24:30 (minutes:seconds).";

  let publishedAt = null;
  if (values.publishedAt) {
    publishedAt = dhakaInputToIso(values.publishedAt);
    if (!publishedAt) errors.publishedAt = "Please choose a valid date and time.";
  }

  if (values.episodeId && !(await getEpisodeForAdmin(values.episodeId))) errors.form = "This episode no longer exists.";

  if (Object.keys(errors).length > 0) return { status: "error", errors, values };

  await saveEpisode({
    id: values.episodeId || null,
    title: values.title,
    audioUrl: values.audioUrl,
    duration: Number(lengthMatch[1]) * 60 + Number(lengthMatch[2]),
    publishedAt,
  });

  revalidatePath("/", "layout");
  return { status: "success", message: values.episodeId ? "Episode saved." : "Episode added.", errors: {}, redirectTo: "/admin/podcasts" };
}

export async function removeEpisode(formData) {
  if (!(await isAllowed())) return { status: "error", message: "You are not allowed to do this." };

  await deleteEpisode(readText(formData, "episodeId"));
  revalidatePath("/", "layout");
  return { status: "success", message: "Episode deleted.", redirectTo: "/admin/podcasts" };
}
