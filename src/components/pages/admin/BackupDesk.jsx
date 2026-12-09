import { runBackup } from "@/actions/admin/backupActions";
import ActionButton from "@/components/common/ActionButton";
import SectionTitle from "@/components/common/SectionTitle";
import AdminNotice from "@/components/pages/admin/AdminNotice";
import BackupHistory from "@/components/pages/admin/BackupHistory";
import { getBackupLogs } from "@/lib/backupData";
import { requireAdmin } from "@/lib/currentUser";

export default async function BackupDesk({ searchParams }) {
  await requireAdmin();
  const params = await searchParams;
  const logs = await getBackupLogs();

  return (
    <div className="space-y-10">
      <AdminNotice message={params.done ? "A new backup has been made." : null} />

      <section className="max-w-2xl">
        <SectionTitle title="Make a backup" />
        <p className="mb-4 text-sm leading-relaxed text-ink">
          The database service makes a backup every night at 2:00 am. Make one now before a big change, such as
          deleting many articles.
        </p>
        <ActionButton
          action={runBackup}
         
          className="bg-brand px-6 py-2.5 text-sm font-semibold text-paper hover:bg-brand-dark"
        >
          Back up now
        </ActionButton>
      </section>

      <section>
        <SectionTitle title="Backup history" />
        <BackupHistory logs={logs} />
      </section>
    </div>
  );
}
