"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentUser, isAdmin } from "@/lib/currentUser";
import { createUser, isEmailTaken } from "@/lib/authData";
import { hashPassword } from "@/lib/passwords";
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

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function addUser(formData) {
  const values = {
    name: readText(formData, "name"),
    email: readText(formData, "email"),
    roleId: readText(formData, "roleId"),
  };
  const password = typeof formData.get("password") === "string" ? formData.get("password") : "";

  const admin = await getCurrentUser();
  if (!admin || !isAdmin(admin)) {
    return { status: "error", errors: { form: "Only an administrator can add users." }, values };
  }

  const errors = {};
  if (values.name.length < 2 || values.name.length > 60) errors.name = "Please write a name between 2 and 60 letters.";
  if (!EMAIL_PATTERN.test(values.email)) errors.email = "Please write a valid email address.";
  else if (await isEmailTaken(values.email)) errors.email = "An account with this email already exists.";
  if (!(await isRole(values.roleId))) errors.roleId = "Please choose a role.";
  if (password.length < 8 || !/[a-zA-Z]/.test(password) || !/\d/.test(password)) {
    errors.password = "Use at least 8 characters with at least one letter and one number.";
  }

  if (Object.keys(errors).length > 0) return { status: "error", errors, values };

  await createUser({ name: values.name, email: values.email, passwordHash: hashPassword(password), roleId: values.roleId });
  revalidatePath("/admin/users");
  return { status: "success", message: `${values.name} was added.`, errors: {}, values: { roleId: values.roleId } };
}
