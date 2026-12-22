import { redirect } from "next/navigation";
import { cache } from "react";
import { auth } from "@/auth";
import { findUserById } from "@/lib/authData";

export function isAdmin(user) {
  return user.roleId === "role-admin";
}

export function isEditorOrAdmin(user) {
  return user.roleId === "role-editor" || user.roleId === "role-admin";
}

export function homePathFor(user) {
  if (user.roleId === "role-reporter") return "/reporter";
  if (isEditorOrAdmin(user)) return "/admin";
  return "/account";
}

export const getCurrentUser = cache(async () => {
  const session = await auth();
  if (!session?.user?.id) return null;

  const user = await findUserById(session.user.id);
  if (!user || user.status !== "ACTIVE") return null;

  return user;
});

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}

export async function requireReporter() {
  const user = await requireUser();
  if (user.roleId !== "role-reporter") redirect("/account");
  return user;
}

export async function requireEditor() {
  const user = await requireUser();
  if (!isEditorOrAdmin(user)) redirect("/account");
  return user;
}

export async function requireAdmin() {
  const user = await requireEditor();
  if (!isAdmin(user)) redirect("/admin");
  return user;
}
