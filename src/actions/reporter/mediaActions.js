"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/currentUser";
import { saveUpload } from "@/lib/fileStorage";
import { checkMediaForm } from "@/lib/mediaForm";
import { addMedia, deleteMedia } from "@/lib/reporterData";

export async function uploadMedia(formData) {
  const user = await getCurrentUser();
  if (!user || user.roleId !== "role-reporter") {
    return { status: "error", errors: { form: "Please log in again as a reporter." }, values: {} };
  }

  const { values, errors, upload } = await checkMediaForm(formData);
  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  await addMedia(
    user.id,
    { file: await saveUpload(upload, "media"), altText: values.altText, caption: values.caption, sizeBytes: upload.sizeBytes },
    new Date().toISOString(),
  );
  revalidatePath("/reporter/media");

  return { status: "saved", errors: {}, values: { altText: "", caption: "" } };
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

export async function uploadMediaInline(formData) {
  const user = await getCurrentUser();
  if (!user || user.roleId !== "role-reporter") {
    return { status: "error", message: "Please log in again as a reporter." };
  }

  const { errors, upload, values } = await checkMediaForm(formData);
  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, message: Object.values(errors)[0] };
  }

  const photo = await addMedia(
    user.id,
    { file: await saveUpload(upload, "media"), altText: values.altText, caption: values.caption, sizeBytes: upload.sizeBytes },
    new Date().toISOString(),
  );
  revalidatePath("/reporter/media");

  return { status: "success", message: "Photo uploaded.", photo };
}
