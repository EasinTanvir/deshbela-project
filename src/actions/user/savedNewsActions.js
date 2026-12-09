"use server";

import { revalidatePath } from "next/cache";
import { addBookmark, removeBookmark } from "@/lib/accountData";
import { getCurrentUser } from "@/lib/currentUser";

export async function removeSavedNews(formData) {
  const user = await getCurrentUser();
  if (!user) return { status: "error", message: "You are not allowed to do this." };

  const articleId = formData.get("articleId");
  if (typeof articleId !== "string" || articleId === "") return { status: "error", message: "Nothing to remove." };

  await removeBookmark(user.id, articleId);
  revalidatePath("/account/bookmarks");
  return { status: "success", message: "Removed from saved news." };
}

export async function saveNews(formData) {
  const user = await getCurrentUser();
  if (!user) return { status: "error", message: "Please log in to save news." };

  const articleId = formData.get("articleId");
  if (typeof articleId !== "string" || articleId === "") return { status: "error", message: "Nothing to save." };

  await addBookmark(user.id, articleId);
  revalidatePath("/account/bookmarks");
  return { status: "success", message: "Saved. You can read it later from your account." };
}
