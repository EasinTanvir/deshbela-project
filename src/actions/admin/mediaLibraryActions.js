"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser, isEditorOrAdmin } from "@/lib/currentUser";
import { addLibraryMedia, deleteLibraryMedia } from "@/lib/mediaLibraryData";
import { saveUpload } from "@/lib/fileStorage";
import { checkMediaForm } from "@/lib/mediaForm";

export async function uploadLibraryMedia(formData) {
  const user = await getCurrentUser();
  if (!user || !isEditorOrAdmin(user)) {
    return { status: "error", errors: { form: "Please log in again as an editor." }, values: {} };
  }

  const { values, errors, upload } = await checkMediaForm(formData);
  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  await addLibraryMedia(
    user.id,
    { file: await saveUpload(upload, "media"), altText: values.altText, caption: values.caption, sizeBytes: upload.sizeBytes },
    new Date().toISOString(),
  );
  revalidatePath("/admin/media");

  return { status: "saved", errors: {}, values: { altText: "", caption: "" } };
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

export async function uploadLibraryMediaInline(formData) {
  const user = await getCurrentUser();
  if (!user || !isEditorOrAdmin(user)) {
    return { status: "error", message: "Please log in again as an editor." };
  }

  const { errors, upload, values } = await checkMediaForm(formData);
  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, message: Object.values(errors)[0] };
  }

  const photo = await addLibraryMedia(
    user.id,
    { file: await saveUpload(upload, "media"), altText: values.altText, caption: values.caption, sizeBytes: upload.sizeBytes },
    new Date().toISOString(),
  );
  revalidatePath("/admin/media");

  return { status: "success", message: "Photo uploaded.", photo };
}
