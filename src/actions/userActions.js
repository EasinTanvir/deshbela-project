"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentUser, isAdmin } from "@/lib/currentUser";
import { isRole, updateUserAccess } from "@/lib/userAdminData";

const STATUSES = ["ACTIVE", "BLOCKED"];

function readText(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function changeUserAccess(formData) {
  const admin = await getCurrentUser("role-admin");
  if (!admin || !isAdmin(admin)) return;

  const userId = readText(formData, "userId");
  const roleId = readText(formData, "roleId");
  const status = readText(formData, "status");

  if (userId === admin.id) redirect("/admin/users?saved=own");
  if (!(await isRole(roleId)) || !STATUSES.includes(status)) redirect("/admin/users?saved=invalid");

  const saved = await updateUserAccess(userId, { roleId, status });
  revalidatePath("/admin", "layout");
  redirect(`/admin/users?saved=${saved ? "updated" : "invalid"}`);
}
