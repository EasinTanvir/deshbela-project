"use server";

import { revalidatePath } from "next/cache";
import { checkArticle, readArticleForm } from "@/lib/articleForm";
import { isOnSite } from "@/lib/articleStatus";
import { getCurrentUser } from "@/lib/currentUser";
import { createArticle, deleteArticle, getReporterArticle, updateArticle } from "@/lib/reporterData";

async function getReporter() {
  const user = await getCurrentUser();
  return user && user.roleId === "role-reporter" ? user : null;
}

function loginAgain(values) {
  return {
    status: "error",
    errors: { form: "Please log in again as a reporter." },
    values,
  };
}

export async function saveNewArticle(formData) {
  const user = await getReporter();
  const values = readArticleForm(formData);
  if (!user) return loginAgain(values);

  const { errors, photo, tagIds, slug } = await checkArticle(user.id, values, null);

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  const status = values.intent === "submit" ? "IN_REVIEW" : "DRAFT";
  await createArticle(user.id, { ...values, tagIds, slug }, photo, status, new Date().toISOString());

  revalidatePath("/reporter", "layout");
  return {
    status: "success",
    message: values.intent === "submit" ? "Article sent to the editor." : "Draft saved.",
    redirectTo: "/reporter/articles",
  };
}

export async function saveArticleChanges(formData) {
  const user = await getReporter();
  const values = readArticleForm(formData);
  if (!user) return loginAgain(values);

  const articleId = formData.get("articleId");
  const article = typeof articleId === "string" ? await getReporterArticle(user.id, articleId) : null;

  if (!article) {
    return { status: "error", errors: { form: "This article was not found." }, values };
  }

  const keepsStatus = isOnSite(article.status) || article.status === "IN_REVIEW";
  const checkValues = keepsStatus ? { ...values, intent: "submit" } : values;
  const { errors, photo, tagIds, slug } = await checkArticle(user.id, checkValues, article.id);
  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  const sendsToEditor = values.intent === "submit" && !isOnSite(article.status);
  const status = sendsToEditor ? "IN_REVIEW" : article.status;
  await updateArticle(article.id, { ...values, tagIds, slug }, photo, status, new Date().toISOString());

  revalidatePath("/", "layout");
  return {
    status: "success",
    message: sendsToEditor ? "Article sent to the editor." : "Changes saved.",
    redirectTo: "/reporter/articles",
  };
}

export async function deleteOwnArticle(formData) {
  const user = await getReporter();
  if (!user) return { status: "error", message: "You are not allowed to do this." };

  const articleId = formData.get("articleId");
  const article = typeof articleId === "string" ? await getReporterArticle(user.id, articleId) : null;
  if (!article) return { status: "error", message: "This article was not found." };

  await deleteArticle(article.id);
  revalidatePath("/", "layout");
  return { status: "success", message: "Deleted.", redirectTo: "/reporter/articles" };
}
