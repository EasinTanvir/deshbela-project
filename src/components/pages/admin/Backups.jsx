import AdminShell from "@/components/pages/admin/AdminShell";
import BackupDesk from "@/components/pages/admin/BackupDesk";

export default function Backups({ searchParams }) {
  return (
    <AdminShell title="Backups" href="/admin/backups">
      <BackupDesk searchParams={searchParams} />
    </AdminShell>
  );
}
