"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser, isAdmin } from "@/lib/currentUser";
import { deleteContactMessage, markInquiryReplied } from "@/lib/messageData";

function readText(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

async function isAllowed() {
  const user = await getCurrentUser();
  return Boolean(user && isAdmin(user));
}

export async function markReplied(formData) {
  if (!(await isAllowed())) return { status: "error", message: "You are not allowed to do this." };

  await markInquiryReplied(readText(formData, "inquiryId"));
  revalidatePath("/admin", "layout");
  return { status: "success", message: "Marked as replied." };
}

export async function removeContactMessage(formData) {
  if (!(await isAllowed())) return { status: "error", message: "You are not allowed to do this." };

  await deleteContactMessage(readText(formData, "messageId"));
  revalidatePath("/admin", "layout");
  return { status: "success", message: "Message deleted." };
}
