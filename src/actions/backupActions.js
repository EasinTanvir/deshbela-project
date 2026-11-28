"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { addBackupLog } from "@/lib/backupData";
import { getCurrentUser, isAdmin } from "@/lib/currentUser";

export async function runBackup() {
  const admin = await getCurrentUser("role-admin");
  if (!admin || !isAdmin(admin)) return;

  await addBackupLog(new Date().toISOString());
  revalidatePath("/admin/backups");
  redirect("/admin/backups?done=1");
}
