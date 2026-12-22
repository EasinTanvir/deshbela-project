"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser, isEditorOrAdmin } from "@/lib/currentUser";
import { addPayout, deletePayout, getPayout, getReporterEarning } from "@/lib/earningsData";
import { isMailReady, sendMail } from "@/lib/mailer";

function readText(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

async function getStaff() {
  const user = await getCurrentUser();
  return user && isEditorOrAdmin(user) ? user : null;
}

export async function recordPayout(formData) {
  const values = { reporterId: readText(formData, "reporterId"), amount: readText(formData, "amount"), note: readText(formData, "note") };

  const staff = await getStaff();
  if (!staff) return { status: "error", errors: { form: "You are not allowed to do this." }, values };

  const reporter = await getReporterEarning(values.reporterId);
  if (!reporter) return { status: "error", errors: { form: "This reporter was not found." }, values };

  const errors = {};
  const amount = Number(values.amount);
  if (!Number.isFinite(amount) || amount <= 0) errors.amount = "Please write an amount more than 0.";
  else if (amount > reporter.due) errors.amount = `This is more than the ${reporter.due} taka that is due.`;
  if (values.note.length > 200) errors.note = "Please keep the note under 200 letters.";

  if (Object.keys(errors).length > 0) return { status: "error", errors, values };

  await addPayout({
    reporterId: reporter.userId,
    amount: Math.round(amount * 100) / 100,
    note: values.note,
    recordedBy: staff.id,
    paidAt: new Date().toISOString(),
  });

  revalidatePath("/admin/earnings");
  revalidatePath("/admin/payments");
  revalidatePath(`/admin/earnings/${reporter.userId}`);
  revalidatePath("/reporter", "layout");
  return {
    status: "success",
    message: "Payment recorded.",
    errors: {},
    values: { reporterId: reporter.userId },
    redirectTo: "/admin/payments",
  };
}

export async function removePayout(formData) {
  if (!(await getStaff())) return { status: "error", message: "You are not allowed to do this." };

  const payout = await getPayout(readText(formData, "payoutId"));
  if (!payout) return { status: "error", message: "This payment was not found." };

  await deletePayout(payout.id);
  revalidatePath("/admin/earnings");
  revalidatePath("/admin/payments");
  revalidatePath(`/admin/earnings/${payout.reporterId}`);
  revalidatePath("/reporter", "layout");
  return { status: "success", message: "Payment removed." };
}

export async function emailReporter(formData) {
  const values = {
    reporterId: readText(formData, "reporterId"),
    subject: readText(formData, "subject"),
    body: readText(formData, "body"),
  };

  const staff = await getStaff();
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
