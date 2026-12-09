"use server";

import { revalidatePath } from "next/cache";
import { addBreakingNews, moveBreakingNews, removeBreakingNews } from "@/lib/breakingNewsData";
import { getCurrentUser, isEditorOrAdmin } from "@/lib/currentUser";

function readText(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

async function isAllowed() {
  const user = await getCurrentUser();
  return Boolean(user && isEditorOrAdmin(user));
}

export async function moveBreaking(formData) {
  if (!(await isAllowed())) return { status: "error", message: "You are not allowed to do this." };

  const direction = readText(formData, "direction") === "up" ? "up" : "down";
  await moveBreakingNews(readText(formData, "articleId"), direction);
  revalidatePath("/", "layout");
  return { status: "success", message: "Order changed." };
}

export async function addBreaking(formData) {
  if (!(await isAllowed())) return { status: "error", message: "You are not allowed to do this." };

  await addBreakingNews(readText(formData, "articleId"));
  revalidatePath("/", "layout");
  return { status: "success", message: "Added to breaking news." };
}

export async function removeBreaking(formData) {
  if (!(await isAllowed())) return { status: "error", message: "You are not allowed to do this." };

  await removeBreakingNews(readText(formData, "articleId"));
  revalidatePath("/", "layout");
  return { status: "success", message: "Removed from breaking news." };
}
