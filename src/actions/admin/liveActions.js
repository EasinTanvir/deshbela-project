"use server";

import { revalidatePath, updateTag } from "next/cache";
import { getCurrentUser, isEditorOrAdmin } from "@/lib/currentUser";
import { deleteStream, getStreamForAdmin, saveStream, setStreamStatus } from "@/lib/liveAdminData";
import { LIVE_TAG } from "@/lib/liveData";

const STATUSES = ["LIVE", "ENDED"];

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

export async function submitStream(formData) {
  const values = {
    streamId: readText(formData, "streamId"),
    title: readText(formData, "title"),
    streamUrl: readText(formData, "streamUrl"),
  };

  if (!(await isAllowed())) return { status: "error", errors: { form: "You are not allowed to do this." }, values };

  const errors = {};
  if (values.title.length < 3 || values.title.length > 120) errors.title = "Please write a title between 3 and 120 letters.";
  if (!isWebAddress(values.streamUrl)) errors.streamUrl = "Please write the full link, starting with https://";
  if (values.streamId && !(await getStreamForAdmin(values.streamId))) errors.form = "This stream no longer exists.";

  if (Object.keys(errors).length > 0) return { status: "error", errors, values };

  await saveStream({ id: values.streamId || null, title: values.title, streamUrl: values.streamUrl });

  updateTag(LIVE_TAG);
  revalidatePath("/", "layout");
  return {
    status: "success",
    message: values.streamId ? "Stream saved." : "The stream is live on the Live page now.",
    errors: {},
    redirectTo: "/admin/live",
  };
}

export async function changeStreamStatus(formData) {
  if (!(await isAllowed())) return { status: "error", message: "You are not allowed to do this." };

  const status = readText(formData, "status");
  const stream = await getStreamForAdmin(readText(formData, "streamId"));
  if (!stream || !STATUSES.includes(status)) return { status: "error", message: "This stream was not found." };

  await setStreamStatus(stream.id, status);
  updateTag(LIVE_TAG);
  revalidatePath("/", "layout");
  return { status: "success", message: status === "LIVE" ? "The stream is live now." : "The stream has ended." };
}

export async function removeStream(formData) {
  if (!(await isAllowed())) return { status: "error", message: "You are not allowed to do this." };

  await deleteStream(readText(formData, "streamId"));
  updateTag(LIVE_TAG);
  revalidatePath("/", "layout");
  return { status: "success", message: "Stream deleted." };
}
