"use server";

import { getCurrentUser } from "@/lib/currentUser";
import { addComment } from "@/lib/engagementData";

export async function postComment(formData) {
  const user = await getCurrentUser();
  if (!user) return { status: "error", errors: { form: "Please log in to write a comment." } };

  const articleId = formData.get("articleId");
  const bodyValue = formData.get("body");
  const body = typeof bodyValue === "string" ? bodyValue.trim() : "";

  const errors = {};
  if (typeof articleId !== "string" || articleId === "") errors.form = "This article could not be found.";
  if (body.length < 3) errors.body = "Please write at least 3 letters.";
  if (body.length > 1000) errors.body = "Please keep your comment under 1000 letters.";
  if (Object.keys(errors).length > 0) return { status: "error", errors };

  await addComment({ userId: user.id, articleId, parentId: null, body });
  return { status: "success", message: "Thank you. Your comment will appear after an editor checks it." };
}
