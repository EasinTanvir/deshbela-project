"use server";

import { signOut } from "@/auth";

export async function logOut() {
  await signOut({ redirect: false });
  return { status: "success", message: "You are logged out.", redirectTo: "/" };
}
