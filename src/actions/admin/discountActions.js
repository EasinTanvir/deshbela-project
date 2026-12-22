"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser, isEditorOrAdmin } from "@/lib/currentUser";
import { deleteDiscount, getDiscount, saveDiscount, setDiscountStatus } from "@/lib/subscription/discountData";
import { checkDiscount, readDiscountForm } from "@/lib/subscription/subscriptionForms";

async function currentEditor() {
  const user = await getCurrentUser();
  return user && isEditorOrAdmin(user) ? user : null;
}

function refresh() {
  revalidatePath("/admin/subscription-discounts");
  revalidatePath("/reporter/subscription");
  revalidatePath("/reporter-subscription");
}

export async function saveDiscountForm(formData) {
  const user = await currentEditor();
  if (!user) return { status: "error", message: "Please log in again as an editor." };

  const discountId = String(formData.get("discountId") || "");
  if (discountId && !(await getDiscount(discountId))) return { status: "error", message: "This discount was not found." };

  const values = readDiscountForm(formData);
  const errors = checkDiscount(values);
  if (Object.keys(errors).length > 0) return { status: "error", errors, message: "Please fix the marked fields." };

  await saveDiscount(discountId, values, user.id);
  refresh();
  return { status: "success", message: discountId ? "Discount updated." : "Discount added.", errors: {}, redirectTo: "/admin/subscription-discounts" };
}

export async function toggleDiscount(formData) {
  if (!(await currentEditor())) return { status: "error", message: "You are not allowed to do this." };

  const discount = await getDiscount(String(formData.get("discountId") || ""));
  if (!discount) return { status: "error", message: "This discount was not found." };

  const status = discount.status === "ACTIVE" ? "PAUSED" : "ACTIVE";
  await setDiscountStatus(discount.id, status);
  refresh();
  return { status: "success", message: status === "ACTIVE" ? "Discount is on." : "Discount is paused." };
}

export async function removeDiscount(formData) {
  if (!(await currentEditor())) return { status: "error", message: "You are not allowed to do this." };

  const discount = await getDiscount(String(formData.get("discountId") || ""));
  if (!discount) return { status: "error", message: "This discount was not found." };

  await deleteDiscount(discount.id);
  refresh();
  return { status: "success", message: "Discount deleted. Past invoices keep their discount." };
}
