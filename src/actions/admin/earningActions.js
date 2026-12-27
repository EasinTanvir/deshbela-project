"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser, isAdmin } from "@/lib/currentUser";
import { deletePayout, getPayout, getReporterEarning, isLatestPayout, payReporter } from "@/lib/earningsData";
import { isMailReady, sendMail } from "@/lib/mailer";

function readText(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

async function getAdmin() {
  const user = await getCurrentUser();
  return user && isAdmin(user) ? user : null;
}

export async function recordPayout(formData) {
  const values = { reporterId: readText(formData, "reporterId"), note: readText(formData, "note") };

  const staff = await getAdmin();
  if (!staff) return { status: "error", errors: { form: "You are not allowed to do this." }, values };

  const reporter = await getReporterEarning(values.reporterId);
  if (!reporter || !reporter.isApproved) return { status: "error", errors: { form: "This reporter was not found." }, values };
  if (values.note.length > 200) return { status: "error", errors: { note: "Please keep the note under 200 letters." }, values };

  const plan = await payReporter(reporter, { note: values.note, recordedBy: staff.id, paidAt: new Date().toISOString() });
  if (!plan) return { status: "error", errors: { form: "Nothing is due now." }, values };

  refreshEarnings(reporter.userId);
  return {
    status: "success",
    message: `Payment of ${plan.amount} taka for ${plan.views} views recorded.`,
    errors: {},
    values: { reporterId: reporter.userId },
    redirectTo: "/admin/payments",
  };
}

export async function removePayout(formData) {
  if (!(await getAdmin())) return { status: "error", message: "You are not allowed to do this." };

  const payout = await getPayout(readText(formData, "payoutId"));
  if (!payout) return { status: "error", message: "This payment was not found." };
  if (!(await isLatestPayout(payout))) return { status: "error", message: "Only the latest payment can be removed." };

  await deletePayout(payout);
  refreshEarnings(payout.reporterId);
  return { status: "success", message: "Payment removed. Its views are due again." };
}

function refreshEarnings(reporterId) {
  revalidatePath("/admin/earnings");
  revalidatePath("/admin/payments");
  revalidatePath(`/admin/earnings/${reporterId}`);
  revalidatePath("/reporter", "layout");
}

export async function emailReporter(formData) {
  const values = {
    reporterId: readText(formData, "reporterId"),
    subject: readText(formData, "subject"),
    body: readText(formData, "body"),
  };

  const staff = await getAdmin();
  if (!staff) return { status: "error", errors: { form: "You are not allowed to do this." }, values };

  const reporter = await getReporterEarning(values.reporterId);
  if (!reporter) return { status: "error", errors: { form: "This reporter was not found." }, values };

  const errors = {};
  if (values.subject.length < 3 || values.subject.length > 100) errors.subject = "Please write a subject between 3 and 100 letters.";
  if (values.body.length < 10 || values.body.length > 2000) errors.body = "Please write a message between 10 and 2000 letters.";
  if (Object.keys(errors).length > 0) return { status: "error", errors, values };

  if (!isMailReady()) {
    return { status: "error", errors: { form: "Email is not set up on this server yet. Add the SMTP settings to .env." }, values };
  }

  const sent = await sendMail({
    to: reporter.email,
    subject: values.subject,
    text: `${values.body}\n\n${staff.name}\nDESHBELA`,
    replyTo: staff.email,
  });
  if (!sent) return { status: "error", errors: { form: "The email could not be sent. Please try again." }, values };

  return { status: "success", message: "Email sent.", errors: {}, values: { reporterId: reporter.userId } };
}
