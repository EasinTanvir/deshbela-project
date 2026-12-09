"use server";

import { subscribeEmail } from "@/lib/accountData";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function subscribeToNewsletter(formData) {
  if (formData.get("website")) return { status: "success", message: "You are subscribed." };

  const email = formData.get("email");
  if (typeof email !== "string" || !EMAIL_PATTERN.test(email.trim())) {
    return { status: "error", message: "Please write a valid email address." };
  }

  await subscribeEmail(email.trim());
  return { status: "success", message: "Thank you. You will get the morning newsletter." };
}
