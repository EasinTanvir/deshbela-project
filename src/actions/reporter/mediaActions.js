"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/currentUser";
import { checkUploadedPhoto } from "@/lib/mediaForm";
import { addMedia, deleteMedia } from "@/lib/reporterData";

export async function uploadMedia(formData) {
  const user = await getCurrentUser();
  if (!user || user.roleId !== "role-reporter") {
    return { status: "error", message: "Please log in again as a reporter." };
  }

  const { values, error } = await checkUploadedPhoto(formData);
  if (error) return { status: "error", message: error };

  const photo = await addMedia(user.id, values, new Date().toISOString());
  revalidatePath("/reporter/media");

  return { status: "success", message: "Photo uploaded.", photo };
}

export async function removeMedia(formData) {
  const user = await getCurrentUser();
  if (!user || user.roleId !== "role-reporter") return { status: "error", message: "You are not allowed to do this." };

  const mediaId = formData.get("mediaId");
  if (typeof mediaId !== "string" || mediaId === "") return { status: "error", message: "Nothing to delete." };

  const removed = await deleteMedia(user.id, mediaId);
  revalidatePath("/reporter/media");
  if (!removed) return { status: "error", message: "This photo is used in an article, so it can not be deleted." };
  return { status: "success", message: "Photo deleted." };
}
