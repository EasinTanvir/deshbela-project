"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser, isAdmin } from "@/lib/currentUser";
import { checkPrices, readPriceForm } from "@/lib/subscription/subscriptionForms";
import { getSubscriptionSettings, saveSubscriptionSettings } from "@/lib/subscription/subscriptionSettings";

async function currentAdmin() {
  const user = await getCurrentUser();
  return user && isAdmin(user) ? user : null;
}

function refresh() {
  revalidatePath("/admin/subscriptions");
  revalidatePath("/reporter/subscription");
  revalidatePath("/reporter-subscription");
}

export async function toggleSubscriptions() {
  const user = await currentAdmin();
  if (!user) return { status: "error", message: "Please log in again as the administrator." };

  const settings = await getSubscriptionSettings();
  const enabled = !settings.enabled;
  await saveSubscriptionSettings({ enabled, updatedBy: user.name });
  refresh();

  return {
    status: "success",
    message: enabled ? "Subscriptions are open again." : "New subscriptions are paused. Current subscribers keep their plan.",
  };
}

export async function savePrices(formData) {
  const user = await currentAdmin();
  if (!user) return { status: "error", message: "Please log in again as the administrator." };

  const values = readPriceForm(formData);
  const errors = checkPrices(values);
  if (Object.keys(errors).length > 0) return { status: "error", errors, values, message: "Please fix the prices." };

  await saveSubscriptionSettings({ ...values, updatedBy: user.name });
  refresh();
  return { status: "success", message: "Prices saved. New payments use them from now on.", errors: {}, values };
}
