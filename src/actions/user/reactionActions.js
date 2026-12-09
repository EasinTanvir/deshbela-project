"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/currentUser";
import { setReaction } from "@/lib/engagementData";

const TYPES = ["LIKE", "LOVE", "SAD", "ANGRY"];

export async function reactToArticle(formData) {
  const user = await getCurrentUser();
  if (!user) return { status: "error", message: "Please log in to react to news." };

  const articleId = formData.get("articleId");
  const type = formData.get("type");
  if (typeof articleId !== "string" || !TYPES.includes(type)) {
    return { status: "error", message: "This reaction is not valid." };
  }

  const current = await setReaction(user.id, articleId, type);
  revalidatePath("/news/[slug]", "page");
  return { status: "success", reaction: current };
}
