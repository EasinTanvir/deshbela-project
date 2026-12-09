"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { nameToSlug } from "@/lib/articleHelpers";
import { getCurrentUser, isEditorOrAdmin } from "@/lib/currentUser";
import { deleteTag, getTag, isTagSlugTaken, saveTag } from "@/lib/taxonomyData";

const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

function readText(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

async function isAllowed() {
  const user = await getCurrentUser();
  return Boolean(user && isEditorOrAdmin(user));
}

export async function submitTag(formData) {
  const id = readText(formData, "tagId");
  const name = readText(formData, "name");
  const values = { name, slug: readText(formData, "slug").toLowerCase() || nameToSlug(name) };

  if (!(await isAllowed())) {
    return { status: "error", errors: { form: "Please log in again as an editor." }, values };
  }

  const existing = id ? await getTag(id) : null;
  const errors = {};

  if (id && !existing) errors.form = "This tag no longer exists.";
  if (name.length < 2 || name.length > 40) errors.name = "Please write a name between 2 and 40 letters.";

  if (!SLUG_PATTERN.test(values.slug)) errors.slug = "Use only small letters, numbers and dashes.";
  else if (await isTagSlugTaken(values.slug, id)) errors.slug = "Another tag already uses this web address.";

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  await saveTag({ id: existing ? existing.id : null, ...values });
  revalidatePath("/", "layout");
  return { status: "success", message: existing ? "Tag updated." : "Tag added.", redirectTo: "/admin/tags" };
}

export async function removeTag(formData) {
  if (!(await isAllowed())) return { status: "error", message: "You are not allowed to do this." };

  await deleteTag(readText(formData, "tagId"));
  revalidatePath("/", "layout");
  return { status: "success", message: "Tag deleted.", redirectTo: "/admin/tags" };
}
