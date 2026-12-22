"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { nameToSlug } from "@/lib/articleHelpers";
import { CATEGORIES_TAG } from "@/lib/siteData";
import { getCurrentUser, isAdmin } from "@/lib/currentUser";
import {
  deleteCategory,
  getCategory,
  hasSubCategories,
  isCategorySlugTaken,
  isTopCategory,
  saveCategory,
} from "@/lib/taxonomyData";

const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

function readText(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

async function isAllowed() {
  const user = await getCurrentUser();
  return Boolean(user && isAdmin(user));
}

export async function submitCategory(formData) {
  const id = readText(formData, "categoryId");
  const name = readText(formData, "name");
  const values = {
    name,
    slug: readText(formData, "slug").toLowerCase() || nameToSlug(name),
    parentId: readText(formData, "parentId"),
  };

  if (!(await isAllowed())) {
    return { status: "error", errors: { form: "Only an administrator can change sections." }, values };
  }

  const existing = id ? await getCategory(id) : null;
  const errors = {};

  if (id && !existing) errors.form = "This section no longer exists.";
  if (name.length < 2 || name.length > 40) errors.name = "Please write a name between 2 and 40 letters.";

  if (!SLUG_PATTERN.test(values.slug)) errors.slug = "Use only small letters, numbers and dashes.";
  else if (await isCategorySlugTaken(values.slug, id)) errors.slug = "Another section already uses this web address.";

  if (values.parentId) {
    if (values.parentId === id || !(await isTopCategory(values.parentId))) {
      errors.parentId = "Please choose a main section from the list.";
    } else if (existing && (await hasSubCategories(existing.id))) {
      errors.parentId = "This section has its own sub-sections, so it must stay a main section.";
    }
  }

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  await saveCategory({ id: existing ? existing.id : null, ...values });
  updateTag(CATEGORIES_TAG);
  revalidatePath("/", "layout");
  return { status: "success", message: existing ? "Section updated." : "Section added.", redirectTo: "/admin/categories" };
}

export async function removeCategory(formData) {
  if (!(await isAllowed())) return { status: "error", message: "You are not allowed to do this." };

  const removed = await deleteCategory(readText(formData, "categoryId"));
  updateTag(CATEGORIES_TAG);
  revalidatePath("/", "layout");
  if (!removed) return { status: "error", message: "This section still has news or sub-sections, so it can not be deleted." };
  return { status: "success", message: "Section deleted.", redirectTo: "/admin/categories" };
}
