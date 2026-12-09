"use server";

import { AuthError } from "next-auth";
import { signIn } from "@/auth";
import { findUserByEmail } from "@/lib/authData";
import { homePathFor } from "@/lib/currentUser";

const WRONG_LOGIN = "The email or password is not correct.";

function readText(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function logIn(formData) {
  const values = { email: readText(formData, "email") };
  const password = typeof formData.get("password") === "string" ? formData.get("password") : "";

  if (readText(formData, "website") !== "") {
    return { status: "error", errors: { form: WRONG_LOGIN }, values };
  }

  const errors = {};
  if (values.email === "") errors.email = "Please write your email address.";
  if (password === "") errors.password = "Please write your password.";
  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  const user = await findUserByEmail(values.email);
  if (user && user.status !== "ACTIVE") {
    return { status: "error", errors: { form: "This account is blocked. Please contact us." }, values };
  }

  try {
    await signIn("credentials", { email: values.email, password, redirect: false });
  } catch (error) {
    if (error instanceof AuthError) {
      return { status: "error", errors: { form: WRONG_LOGIN }, values };
    }
    throw error;
  }

  const from = readText(formData, "from");
  const goesBack = from.startsWith("/") && !from.startsWith("//");

  return {
    status: "success",
    message: `Welcome back, ${user.name.split(" ")[0]}.`,
    redirectTo: goesBack ? from : homePathFor(user),
    errors: {},
    values,
  };
}
