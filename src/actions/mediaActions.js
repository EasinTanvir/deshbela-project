"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/currentUser";
import { checkMediaForm } from "@/lib/mediaForm";
import { addMedia, deleteMedia } from "@/lib/reporterData";

export async function uploadMedia(previousState, formData) {
  const round = previousState.round + 1;
  const user = await getCurrentUser("role-reporter");
  if (!user || user.roleId !== "role-reporter") {
    return { status: "error", round, errors: { form: "Please log in again as a reporter." }, values: {} };
  }

  const { values, errors, upload } = await checkMediaForm(formData);
  if (Object.keys(errors).length > 0) {
    return { status: "error", round, errors, values };
  }

  await addMedia(
    user.id,
    { file: upload.dataUrl, altText: values.altText, caption: values.caption, sizeBytes: upload.sizeBytes },
    new Date().toISOString(),
  );
  revalidatePath("/reporter/media");

  return { status: "saved", round, errors: {}, values: { altText: "", caption: "" } };
}

export async function removeMedia(formData) {
  const user = await getCurrentUser("role-reporter");
  if (!user || user.roleId !== "role-reporter") return;

  const mediaId = formData.get("mediaId");
  if (typeof mediaId !== "string" || mediaId === "") return;

  await deleteMedia(user.id, mediaId);
  revalidatePath("/reporter/media");
}
