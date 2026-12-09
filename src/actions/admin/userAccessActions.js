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
  const admin = await getCurrentUser();
  if (!admin || !isAdmin(admin)) return { status: "error", message: "You are not allowed to do this." };

  const userId = readText(formData, "userId");
  const roleId = readText(formData, "roleId");
  const status = readText(formData, "status");

  if (userId === admin.id) return { status: "error", message: "You can not change your own access." };
  if (!(await isRole(roleId)) || !STATUSES.includes(status)) return { status: "error", message: "This role or status is not valid." };

  const saved = await updateUserAccess(userId, { roleId, status });
  revalidatePath("/admin", "layout");
  if (!saved) return { status: "error", message: "This user no longer exists." };
  return { status: "success", message: "User access updated.", redirectTo: "/admin/users" };
}
