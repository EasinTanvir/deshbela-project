"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser, isEditorOrAdmin } from "@/lib/currentUser";
import { addLibraryMedia, deleteLibraryMedia } from "@/lib/mediaLibraryData";
import { checkMediaForm } from "@/lib/mediaForm";

export async function uploadLibraryMedia(previousState, formData) {
  const round = previousState.round + 1;
  const user = await getCurrentUser("role-admin");
  if (!user || !isEditorOrAdmin(user)) {
    return { status: "error", round, errors: { form: "Please log in again as an editor." }, values: {} };
  }

  const { values, errors, upload } = await checkMediaForm(formData);
  if (Object.keys(errors).length > 0) {
    return { status: "error", round, errors, values };
  }

  await addLibraryMedia(
    user.id,
    { file: upload.dataUrl, altText: values.altText, caption: values.caption, sizeBytes: upload.sizeBytes },
    new Date().toISOString(),
  );
  revalidatePath("/admin/media");

  return { status: "saved", round, errors: {}, values: { altText: "", caption: "" } };
}

export async function removeLibraryMedia(formData) {
  const user = await getCurrentUser("role-admin");
  if (!user || !isEditorOrAdmin(user)) return;

  const mediaId = formData.get("mediaId");
  if (typeof mediaId !== "string" || mediaId === "") return;

  await deleteLibraryMedia(mediaId);
  revalidatePath("/admin/media");
}
