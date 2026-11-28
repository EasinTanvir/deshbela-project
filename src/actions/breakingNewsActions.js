"use server";

import { revalidatePath } from "next/cache";
import { addBreakingNews, moveBreakingNews, removeBreakingNews } from "@/lib/breakingNewsData";
import { getCurrentUser, isEditorOrAdmin } from "@/lib/currentUser";

function readText(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

async function isAllowed() {
  const user = await getCurrentUser("role-admin");
  return Boolean(user && isEditorOrAdmin(user));
}

export async function moveBreaking(formData) {
  if (!(await isAllowed())) return;

  const direction = readText(formData, "direction") === "up" ? "up" : "down";
  await moveBreakingNews(readText(formData, "articleId"), direction);
  revalidatePath("/", "layout");
}

export async function addBreaking(formData) {
  if (!(await isAllowed())) return;

  await addBreakingNews(readText(formData, "articleId"));
  revalidatePath("/", "layout");
}

export async function removeBreaking(formData) {
  if (!(await isAllowed())) return;

  await removeBreakingNews(readText(formData, "articleId"));
  revalidatePath("/", "layout");
}
