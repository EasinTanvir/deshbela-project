"use server";

import { revalidatePath } from "next/cache";
import { createStaffArticle, deleteStaffArticle, getArticleForStaff, updateStaffArticle } from "@/lib/adminArticleData";
import { canStaffEdit } from "@/lib/articleStatus";
import { getCurrentUser, isEditorOrAdmin } from "@/lib/currentUser";
import { checkStaffArticle, readStaffArticleForm } from "@/lib/staffArticleForm";

async function getEditor() {
  const user = await getCurrentUser();
  return user && isEditorOrAdmin(user) ? user : null;
}

function errorState(errors, values) {
  return { status: "error", errors, values };
}

export async function saveStaffArticle(formData) {
  const user = await getEditor();
  const values = readStaffArticleForm(formData);
  if (!user) return errorState({ form: "Please log in again as an editor." }, values);

  const articleId = formData.get("articleId");
  const article = typeof articleId === "string" && articleId ? await getArticleForStaff(articleId) : null;
  if (articleId && (!article || !canStaffEdit(article.status))) {
    return errorState({ form: "This article can not be changed from here." }, values);
  }

  const now = new Date().toISOString();
  const { errors, photo, tagIds, authorIds, publishing, slug } = await checkStaffArticle(values, article ? article.id : null, now);
  if (Object.keys(errors).length > 0) return errorState(errors, values);

  const cleanValues = { ...values, tagIds, authorIds, slug };
  if (article) await updateStaffArticle(article.id, cleanValues, photo, publishing, now);
  else await createStaffArticle(user.id, cleanValues, photo, publishing, now);

  revalidatePath("/", "layout");
  const messages = { now: "Article published.", schedule: "Article scheduled.", draft: "Draft saved." };
  return { status: "success", message: messages[publishing.mode] || "Article saved.", redirectTo: "/admin/articles" };
}

export async function removeStaffArticle(formData) {
  const user = await getEditor();
  if (!user) return { status: "error", message: "You are not allowed to do this." };

  const articleId = formData.get("articleId");
  const article = typeof articleId === "string" ? await getArticleForStaff(articleId) : null;
  if (!article) return { status: "error", message: "This article no longer exists." };

  await deleteStaffArticle(article.id);
  revalidatePath("/", "layout");
  return { status: "success", message: "Deleted.", redirectTo: "/admin/articles" };
}
