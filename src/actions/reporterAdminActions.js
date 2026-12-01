"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentUser, isAdmin } from "@/lib/currentUser";
import { getProfileForAdmin, getReportersWithoutProfile, saveReporterProfile } from "@/lib/reporterAdminData";

function readText(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function submitReporterProfile(previousState, formData) {
  const round = previousState.round + 1;
  const profileId = readText(formData, "profileId");
  const values = {
    userId: readText(formData, "userId"),
    designation: readText(formData, "designation"),
    bio: readText(formData, "bio"),
    payPer100Views: readText(formData, "payPer100Views") || "0",
  };

  const admin = await getCurrentUser("role-admin");
  if (!admin || !isAdmin(admin)) {
    return { status: "error", round, errors: { form: "Only an administrator can change reporter profiles." }, values };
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

  const payRate = Number(values.payPer100Views);
  if (!/^\d+(\.\d{1,2})?$/.test(values.payPer100Views) || payRate > 10000) {
    errors.payPer100Views = "Please write an amount from 0 to 10000 taka.";
  }

  if (Object.keys(errors).length > 0) {
    return { status: "error", round, errors, values };
  }

  await saveReporterProfile({ id: existing ? existing.id : null, ...values, payPer100Views: payRate });
  revalidatePath("/", "layout");
  redirect(`/admin/reporters?saved=${existing ? "updated" : "added"}`);
}
