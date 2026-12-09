import { desc } from "drizzle-orm";
import { db } from "@/db";
import { backupLogs } from "@/db/schema";
import { isoToDhakaInput } from "@/lib/dhakaTime";
import nextId from "@/lib/nextId";

export async function getBackupLogs() {
  return db.select().from(backupLogs).orderBy(desc(backupLogs.createdAt));
}

export async function addBackupLog(now) {
  const stamp = isoToDhakaInput(now).replace("T", "-").replace(":", "");

  await db.insert(backupLogs).values({
    id: await nextId(backupLogs, "backup"),
    status: "SUCCESS",
    location: `neon://deshbela/backup-${stamp}`,
    createdAt: now,
  });
}
