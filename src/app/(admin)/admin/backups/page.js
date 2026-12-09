import BackupDesk from "@/components/pages/admin/BackupDesk";

export const metadata = {
  title: "Backups",
  robots: { index: false },
};

export default function BackupsPage() {
  return <BackupDesk />;
}
