"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser, isAdmin } from "@/lib/currentUser";
import { readImageUpload } from "@/lib/imageUpload";
import { updateSeoSettings } from "@/lib/siteSettingsData";

const LANGUAGE_PATTERN = /^[a-z]{2}$/;

function readText(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function saveSeoSettings(previousState, formData) {
  const round = previousState.round + 1;
  const values = {
    siteTitle: readText(formData, "siteTitle"),
    description: readText(formData, "description"),
    googleNewsName: readText(formData, "googleNewsName"),
    googleNewsLanguage: readText(formData, "googleNewsLanguage").toLowerCase(),
    inGoogleNews: formData.get("inGoogleNews") === "on",
  };

  const admin = await getCurrentUser("role-admin");
  if (!admin || !isAdmin(admin)) {
    return { status: "error", round, errors: { form: "Only an administrator can change SEO settings." }, values };
  }

  const errors = {};
  if (values.siteTitle.length < 3 || values.siteTitle.length > 60) {
    errors.siteTitle = "Please write a site title between 3 and 60 letters.";
  }
  if (values.description.length < 50 || values.description.length > 160) {
    errors.description = "Please write a description between 50 and 160 letters.";
  }
  if (values.googleNewsName.length < 2 || values.googleNewsName.length > 40) {
    errors.googleNewsName = "Please write the publication name between 2 and 40 letters.";
  }
  if (!LANGUAGE_PATTERN.test(values.googleNewsLanguage)) {
    errors.googleNewsLanguage = "Please write a two-letter language code, such as en or bn.";
  }

  const file = formData.get("shareImage");
  const hasNewImage = file && typeof file !== "string" && file.size > 0;
  const upload = hasNewImage ? await readImageUpload(file) : null;
  if (upload && upload.error) errors.shareImage = upload.error;

  if (Object.keys(errors).length > 0) {
    return { status: "error", round, errors, values };
  }

  await updateSeoSettings({ ...values, shareImage: upload ? upload.dataUrl : null });
  revalidatePath("/", "layout");

  return { status: "saved", round, errors: {}, values };
}
