import AdminShell from "@/components/pages/admin/AdminShell";
import BreakingNewsDesk from "@/components/pages/admin/BreakingNewsDesk";

export default function BreakingNews() {
  return (
    <AdminShell title="Breaking news" href="/admin/breaking-news">
      <BreakingNewsDesk />
    </AdminShell>
  );
}
