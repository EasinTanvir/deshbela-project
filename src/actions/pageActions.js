"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentUser, isAdmin } from "@/lib/currentUser";
import { updatePage } from "@/lib/pageAdminData";

function readText(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function savePage(previousState, formData) {
  const round = previousState.round + 1;
  const values = {
    title: readText(formData, "title"),
    body: readText(formData, "body").replace(/\r\n/g, "\n"),
    metaTitle: readText(formData, "metaTitle"),
    metaDescription: readText(formData, "metaDescription"),
  };

  const admin = await getCurrentUser("role-admin");
  if (!admin || !isAdmin(admin)) {
    return { status: "error", round, errors: { form: "Only an administrator can change website pages." }, values };
  }

  const errors = {};
  if (values.title.length < 3 || values.title.length > 80) errors.title = "Please write a title between 3 and 80 letters.";
  if (values.body.length < 50) errors.body = "Please write at least 50 letters of page text.";
  if (values.metaTitle.length < 3 || values.metaTitle.length > 70) {
    errors.metaTitle = "Please write a meta title between 3 and 70 letters.";
  }
  if (values.metaDescription.length < 50 || values.metaDescription.length > 160) {
    errors.metaDescription = "Please write a meta description between 50 and 160 letters.";
  }

  if (Object.keys(errors).length > 0) {
    return { status: "error", round, errors, values };
  }

  const saved = await updatePage(readText(formData, "pageId"), values, new Date().toISOString());
  if (!saved) {
    return { status: "error", round, errors: { form: "This page no longer exists." }, values };
  }

  revalidatePath("/", "layout");
  redirect("/admin/pages?saved=updated");
}
