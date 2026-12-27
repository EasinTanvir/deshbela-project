"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentUser, isAdmin } from "@/lib/currentUser";
import { startCounting } from "@/lib/earningsData";
import { getProfileForAdmin, getReportersWithoutProfile, saveReporterProfile } from "@/lib/reporterAdminData";

function readText(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function submitReporterProfile(formData) {
  const profileId = readText(formData, "profileId");
  const values = {
    userId: readText(formData, "userId"),
    designation: readText(formData, "designation"),
    bio: readText(formData, "bio"),
    payAmount: readText(formData, "payAmount") || "0",
    payViews: readText(formData, "payViews") || "1000",
  };

  const admin = await getCurrentUser();
  if (!admin || !isAdmin(admin)) {
    return { status: "error", errors: { form: "Only an administrator can change reporter profiles." }, values };
  }

  const existing = profileId ? await getProfileForAdmin(profileId) : null;
  const errors = {};

  if (profileId && !existing) errors.form = "This profile no longer exists.";
  if (!profileId) {
    const available = await getReportersWithoutProfile();
    if (!available.some((user) => user.id === values.userId)) errors.userId = "Please choose a reporter from the list.";
  }
  if (values.designation.length < 3 || values.designation.length > 60) {
    errors.designation = "Please write a job title between 3 and 60 letters.";
  }
  if (values.bio.length < 20) errors.bio = "Please write a short bio of at least 20 letters.";
  else if (values.bio.length > 500) errors.bio = "Please keep the bio under 500 letters.";

  const payAmount = Number(values.payAmount);
  const payViews = Number(values.payViews);
  if (!/^\d+(\.\d{1,2})?$/.test(values.payAmount) || payAmount > 100000) {
    errors.payAmount = "Please write an amount from 0 to 100000 taka.";
  }
  if (!/^\d+$/.test(values.payViews) || payViews < 1 || payViews > 10000000) {
    errors.payViews = "Please write a whole number of views, at least 1.";
  }

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  await saveReporterProfile({ id: existing ? existing.id : null, ...values, payAmount, payViews });
  const wasMonetized = existing ? existing.payAmount > 0 : false;
  if (!wasMonetized && payAmount > 0) await startCounting(existing ? existing.userId : values.userId);
  revalidatePath("/", "layout");
  return { status: "success", message: existing ? "Reporter profile updated." : "Reporter profile added.", redirectTo: "/admin/reporters" };
}
