"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser, isEditorOrAdmin } from "@/lib/currentUser";
import { dhakaInputToIso } from "@/lib/dhakaTime";
import { deleteStream, getStreamForAdmin, saveStream, setStreamStatus } from "@/lib/liveAdminData";

const STATUSES = ["SCHEDULED", "LIVE", "ENDED"];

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
    startsAt: readText(formData, "startsAt"),
    status: readText(formData, "status") === "LIVE" ? "LIVE" : "SCHEDULED",
  };

  if (!(await isAllowed())) return { status: "error", errors: { form: "You are not allowed to do this." }, values };

  const errors = {};
  if (values.title.length < 3 || values.title.length > 120) errors.title = "Please write a title between 3 and 120 letters.";
  if (!isWebAddress(values.streamUrl)) errors.streamUrl = "Please write the full link of the stream, starting with https://";

  let startsAt = null;
  if (values.startsAt) {
    startsAt = dhakaInputToIso(values.startsAt);
    if (!startsAt) errors.startsAt = "Please choose a valid date and time.";
  } else if (values.status === "SCHEDULED" || values.streamId) {
    errors.startsAt = "Please choose when the stream starts.";
  } else {
    startsAt = new Date().toISOString();
  }

  if (values.streamId && !(await getStreamForAdmin(values.streamId))) errors.form = "This stream no longer exists.";

  if (Object.keys(errors).length > 0) return { status: "error", errors, values };

  await saveStream({
    id: values.streamId || null,
    title: values.title,
    streamUrl: values.streamUrl,
    startsAt,
    status: values.status,
  });

  revalidatePath("/", "layout");
  return { status: "success", message: values.streamId ? "Stream saved." : "Stream added.", errors: {}, redirectTo: "/admin/live" };
}

export async function changeStreamStatus(formData) {
  if (!(await isAllowed())) return { status: "error", message: "You are not allowed to do this." };

  const status = readText(formData, "status");
  const stream = await getStreamForAdmin(readText(formData, "streamId"));
  if (!stream || !STATUSES.includes(status)) return { status: "error", message: "This stream was not found." };

  await setStreamStatus(stream.id, status);
  revalidatePath("/", "layout");
  const messages = { LIVE: "The stream is live now.", ENDED: "The stream has ended.", SCHEDULED: "The stream is scheduled again." };
  return { status: "success", message: messages[status] };
}

export async function removeStream(formData) {
  if (!(await isAllowed())) return { status: "error", message: "You are not allowed to do this." };

  await deleteStream(readText(formData, "streamId"));
  revalidatePath("/", "layout");
  return { status: "success", message: "Stream deleted." };
}
