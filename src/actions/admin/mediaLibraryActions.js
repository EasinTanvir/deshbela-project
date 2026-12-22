"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser, isEditorOrAdmin } from "@/lib/currentUser";
import { addLibraryMedia, deleteLibraryMedia } from "@/lib/mediaLibraryData";
import { checkUploadedPhoto } from "@/lib/mediaForm";

export async function uploadLibraryMedia(formData) {
  const user = await getCurrentUser();
  if (!user || !isEditorOrAdmin(user)) {
    return { status: "error", message: "Please log in again as an editor." };
  }

  const { values, error } = await checkUploadedPhoto(formData);
  if (error) return { status: "error", message: error };

  const photo = await addLibraryMedia(user.id, values, new Date().toISOString());
  revalidatePath("/admin/media");

  return { status: "success", message: "Photo uploaded.", photo };
}

export async function removeLibraryMedia(formData) {
  const user = await getCurrentUser();
  if (!user || !isEditorOrAdmin(user)) return { status: "error", message: "You are not allowed to do this." };

  const mediaId = formData.get("mediaId");
  if (typeof mediaId !== "string" || mediaId === "") return { status: "error", message: "Nothing to delete." };

  const removed = await deleteLibraryMedia(mediaId);
  revalidatePath("/admin/media");
  if (!removed) return { status: "error", message: "This photo is in use, so it can not be deleted." };
  return { status: "success", message: "Photo deleted." };
}
