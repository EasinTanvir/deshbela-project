"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser, isEditorOrAdmin } from "@/lib/currentUser";
import { deleteComment, setCommentStatus } from "@/lib/engagementData";

function readText(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

async function isAllowed() {
  const user = await getCurrentUser();
  return Boolean(user && isEditorOrAdmin(user));
}

export async function approveComment(formData) {
  if (!(await isAllowed())) return { status: "error", message: "You are not allowed to do this." };

  await setCommentStatus(readText(formData, "commentId"), "APPROVED");
  revalidatePath("/", "layout");
  return { status: "success", message: "Comment approved." };
}

export async function hideComment(formData) {
  if (!(await isAllowed())) return { status: "error", message: "You are not allowed to do this." };

  await setCommentStatus(readText(formData, "commentId"), "HIDDEN");
  revalidatePath("/", "layout");
  return { status: "success", message: "Comment hidden from the site." };
}

export async function showComment(formData) {
  if (!(await isAllowed())) return { status: "error", message: "You are not allowed to do this." };

  await setCommentStatus(readText(formData, "commentId"), "APPROVED");
  revalidatePath("/", "layout");
  return { status: "success", message: "Comment shown on the site again." };
}

export async function removeComment(formData) {
  if (!(await isAllowed())) return { status: "error", message: "You are not allowed to do this." };

  await deleteComment(readText(formData, "commentId"));
  revalidatePath("/", "layout");
  return { status: "success", message: "Comment deleted." };
}
