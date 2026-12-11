"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser, isEditorOrAdmin } from "@/lib/currentUser";
import { deleteComment, getCommentArticleId, isArticleAuthor } from "@/lib/engagementData";

export async function deleteArticleComment(formData) {
  const user = await getCurrentUser();
  if (!user) return { status: "error", message: "Please log in first." };

  const commentId = formData.get("commentId");
  if (typeof commentId !== "string" || commentId === "") return { status: "error", message: "Comment not found." };

  const articleId = await getCommentArticleId(commentId);
  if (!articleId) return { status: "error", message: "Comment not found." };

  const allowed = isEditorOrAdmin(user) || (await isArticleAuthor(user.id, articleId));
  if (!allowed) return { status: "error", message: "You are not allowed to do this." };

  await deleteComment(commentId);
  revalidatePath("/", "layout");
  return { status: "success", message: "Comment deleted." };
}
