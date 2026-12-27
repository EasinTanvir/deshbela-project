"use server";

import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { getCurrentUser, isAdmin } from "@/lib/currentUser";
import { isMailReady, sendMail } from "@/lib/mailer";

function readText(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function emailReporterUser(formData) {
  const values = {
    userId: readText(formData, "userId"),
    subject: readText(formData, "subject"),
    body: readText(formData, "body"),
  };

  const admin = await getCurrentUser();
  if (!admin || !isAdmin(admin)) return { status: "error", errors: { form: "Only an administrator can send this email." }, values };

  const [reporter] = await db.select().from(users).where(eq(users.id, values.userId)).limit(1);
  if (!reporter || reporter.roleId !== "role-reporter") return { status: "error", errors: { form: "This reporter was not found." }, values };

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
    text: `${values.body}\n\n${admin.name}\nDESHBELA`,
    replyTo: admin.email,
  });
  if (!sent) return { status: "error", errors: { form: "The email could not be sent. Please try again." }, values };

  return { status: "success", message: `Email sent to ${reporter.name}.`, errors: {}, values: {} };
}
