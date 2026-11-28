import AdminShell from "@/components/pages/admin/AdminShell";
import DashboardOverview from "@/components/pages/admin/DashboardOverview";

export default function AdminDashboard() {
  return (
    <AdminShell title="Admin dashboard" href="/admin">
      <DashboardOverview />
    </AdminShell>
  );
}
