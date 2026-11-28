import backupLogs from "@/data/backupLogs";
import { isoToDhakaInput } from "@/lib/dhakaTime";
import nextId from "@/lib/nextId";

export async function getBackupLogs() {
  return [...backupLogs].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function addBackupLog(now) {
  const stamp = isoToDhakaInput(now).replace("T", "-").replace(":", "");

  backupLogs.push({
    id: nextId(backupLogs, "backup"),
    status: "SUCCESS",
    location: `atlas://deshbela/backup-${stamp}`,
    createdAt: now,
  });
}
