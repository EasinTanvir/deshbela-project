import AdminShell from "@/components/pages/admin/AdminShell";
import ReporterManager from "@/components/pages/admin/ReporterManager";

export default function Reporters({ searchParams }) {
  return (
    <AdminShell title="Reporters" href="/admin/reporters">
      <ReporterManager searchParams={searchParams} />
    </AdminShell>
  );
}
