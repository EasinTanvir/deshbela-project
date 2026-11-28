import AdminShell from "@/components/pages/admin/AdminShell";
import SeoDesk from "@/components/pages/admin/SeoDesk";

export default function SeoSettings() {
  return (
    <AdminShell title="SEO settings" href="/admin/seo">
      <SeoDesk />
    </AdminShell>
  );
}
