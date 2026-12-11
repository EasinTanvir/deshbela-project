"use server";

import { revalidatePath } from "next/cache";
import { approveApplication, getApplicationById, rejectApplication } from "@/lib/applicationData";
import { getCurrentUser, isEditorOrAdmin } from "@/lib/currentUser";
import { findUserById } from "@/lib/authData";

function readText(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

async function loadPending(formData) {
  const reviewer = await getCurrentUser();
  if (!reviewer || !isEditorOrAdmin(reviewer)) return { error: "You are not allowed to do this." };

  const application = await getApplicationById(readText(formData, "applicationId"));
  if (!application) return { error: "This application no longer exists." };
  if (application.status !== "PENDING") return { error: "This application was already reviewed." };

  return { reviewer, application };
}

export async function approveReporterApplication(formData) {
  const { error, reviewer, application } = await loadPending(formData);
  if (error) return { status: "error", message: error };

  const applicant = await findUserById(application.userId);
  if (!applicant || applicant.roleId !== "role-reader") {
    return { status: "error", message: "This person is no longer a reader, so the role was not changed." };
  }

  await approveApplication(application, reviewer.id);
  revalidatePath("/admin", "layout");
  revalidatePath("/become-a-reporter");
  return { status: "success", message: `${applicant.name} is now a reporter.` };
}

export async function rejectReporterApplication(formData) {
  const { error, reviewer, application } = await loadPending(formData);
  if (error) return { status: "error", message: error };

  const note = readText(formData, "note");
  if (note.length < 5 || note.length > 300) {
    return { status: "error", message: "Please give a reason between 5 and 300 letters." };
  }

  await rejectApplication(application, reviewer.id, note);
  revalidatePath("/admin", "layout");
  revalidatePath("/become-a-reporter");
  return { status: "success", message: "Application rejected." };
}
