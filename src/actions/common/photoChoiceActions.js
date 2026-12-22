"use server";

import { getCurrentUser, isEditorOrAdmin } from "@/lib/currentUser";
import { getPhotoChoices } from "@/lib/photoChoices";

export async function loadPhotoChoices(offset) {
  const user = await getCurrentUser();
  if (!user) return { status: "error", message: "Please log in again." };

  const start = Number.isInteger(offset) && offset > 0 ? offset : 0;
  if (isEditorOrAdmin(user)) return { status: "success", ...(await getPhotoChoices({ offset: start })) };
  if (user.roleId === "role-reporter") {
    return { status: "success", ...(await getPhotoChoices({ uploadedById: user.id, offset: start })) };
  }
  return { status: "error", message: "You are not allowed to do this." };
}
