import AdminShell from "@/components/pages/admin/AdminShell";
import PageManager from "@/components/pages/admin/PageManager";

export default function WebsitePages({ searchParams }) {
  return (
    <AdminShell title="Website pages" href="/admin/pages">
      <PageManager searchParams={searchParams} />
    </AdminShell>
  );
}
