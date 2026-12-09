"use server";

import { revalidatePath } from "next/cache";
import { addBackupLog } from "@/lib/backupData";
import { getCurrentUser, isAdmin } from "@/lib/currentUser";

export async function runBackup() {
  const admin = await getCurrentUser();
  if (!admin || !isAdmin(admin)) return { status: "error", message: "You are not allowed to do this." };

  await addBackupLog(new Date().toISOString());
  revalidatePath("/admin/backups");
  return { status: "success", message: "Backup created.", redirectTo: "/admin/backups" };
}
