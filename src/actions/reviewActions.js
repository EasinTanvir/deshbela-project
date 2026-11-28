"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentUser, isEditorOrAdmin } from "@/lib/currentUser";
import { dhakaInputToIso } from "@/lib/dhakaTime";
import { saveReview } from "@/lib/reviewData";

function readText(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function reviewArticle(previousState, formData) {
  const round = previousState.round + 1;
  const values = {
    decision: readText(formData, "decision"),
    comment: readText(formData, "comment"),
    publishMode: readText(formData, "publishMode") === "schedule" ? "schedule" : "now",
    scheduledAt: readText(formData, "scheduledAt"),
  };

  const user = await getCurrentUser("role-admin");
  if (!user || !isEditorOrAdmin(user)) {
    return { status: "error", round, errors: { form: "Please log in again as an editor." }, values };
  }

  const now = new Date().toISOString();
  const errors = {};
  let scheduledAt = null;

  if (values.decision !== "APPROVED" && values.decision !== "REJECTED") {
    errors.decision = "Please approve or reject the article.";
  }
  if (values.decision === "REJECTED" && values.comment.length < 10) {
    errors.comment = "Please tell the reporter what to change.";
  }
  if (values.comment.length > 1000) errors.comment = "Please keep the feedback under 1000 letters.";

  if (values.decision === "APPROVED" && values.publishMode === "schedule") {
    scheduledAt = dhakaInputToIso(values.scheduledAt);
    if (!scheduledAt) errors.scheduledAt = "Please choose the date and time to publish.";
    else if (new Date(scheduledAt) <= new Date(now)) errors.scheduledAt = "Please choose a time in the future.";
  }

  if (Object.keys(errors).length > 0) {
    return { status: "error", round, errors, values };
  }

  const saved = await saveReview(
    {
      articleId: readText(formData, "articleId"),
      editorId: user.id,
      decision: values.decision,
      comment: values.comment,
      scheduledAt,
    },
    now,
  );

  if (!saved) {
    return { status: "error", round, errors: { form: "This article has already been reviewed." }, values };
  }

  revalidatePath("/", "layout");
  redirect(`/admin/reviews?done=${values.decision === "REJECTED" ? "rejected" : values.publishMode}`);
}
