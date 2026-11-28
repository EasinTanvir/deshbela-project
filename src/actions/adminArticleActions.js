"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createStaffArticle, deleteStaffArticle, getArticleForStaff, updateStaffArticle } from "@/lib/adminArticleData";
import { canStaffEdit } from "@/lib/articleStatus";
import { getCurrentUser, isEditorOrAdmin } from "@/lib/currentUser";
import { checkStaffArticle, readStaffArticleForm } from "@/lib/staffArticleForm";

async function getEditor() {
  const user = await getCurrentUser("role-admin");
  return user && isEditorOrAdmin(user) ? user : null;
}

function errorState(previousState, errors, values) {
  return { status: "error", round: previousState.round + 1, errors, values };
}

export async function saveStaffArticle(previousState, formData) {
  const user = await getEditor();
  const values = readStaffArticleForm(formData);
  if (!user) return errorState(previousState, { form: "Please log in again as an editor." }, values);

  const articleId = formData.get("articleId");
  const article = typeof articleId === "string" && articleId ? await getArticleForStaff(articleId) : null;
  if (articleId && (!article || !canStaffEdit(article.status))) {
    return errorState(previousState, { form: "This article can not be changed from here." }, values);
  }

  const now = new Date().toISOString();
  const { errors, photo, tagIds, authorIds, publishing } = await checkStaffArticle(values, article ? article.id : null, now);
  if (Object.keys(errors).length > 0) return errorState(previousState, errors, values);

  const cleanValues = { ...values, tagIds, authorIds };
  if (article) await updateStaffArticle(article.id, cleanValues, photo, publishing, now);
  else await createStaffArticle(user.id, cleanValues, photo, publishing, now);

  revalidatePath("/", "layout");
  redirect(`/admin/articles?saved=${publishing.mode}`);
}

export async function removeStaffArticle(formData) {
  const user = await getEditor();
  if (!user) return;

  const articleId = formData.get("articleId");
  const article = typeof articleId === "string" ? await getArticleForStaff(articleId) : null;
  if (!article) return;

  await deleteStaffArticle(article.id);
  revalidatePath("/", "layout");
  redirect("/admin/articles?saved=deleted");
}
