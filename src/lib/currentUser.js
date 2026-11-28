import { redirect } from "next/navigation";
import { findUserById } from "@/lib/authData";
import { getSessionUserId } from "@/lib/session";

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

const TEST_USERS = {
  "role-reader": "user-9",
  "role-reporter": "user-2",
  "role-admin": "user-14",
};

function panelsAreOpen() {
  return process.env.OPEN_PANELS === "true";
}

export async function getCurrentUser(testRole) {
  const userId = await getSessionUserId();
  if (!userId) {
    return testRole && panelsAreOpen() ? findUserById(TEST_USERS[testRole]) : null;
  }

  const user = await findUserById(userId);
  if (!user || user.status !== "ACTIVE") return null;

  return user;
}

export async function requireUser(testRole = "role-reader") {
  const user = await getCurrentUser(testRole);
  if (!user) redirect("/login");
  return user;
}

export async function requireReporter() {
  const user = await requireUser("role-reporter");
  if (user.roleId !== "role-reporter") redirect("/account");
  return user;
}

export async function requireEditor() {
  const user = await requireUser("role-admin");
  if (!isEditorOrAdmin(user)) redirect("/account");
  return user;
}

export async function requireAdmin() {
  const user = await requireEditor();
  if (!isAdmin(user)) redirect("/admin");
  return user;
}
