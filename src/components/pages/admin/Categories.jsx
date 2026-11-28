import AdminShell from "@/components/pages/admin/AdminShell";
import CategoryManager from "@/components/pages/admin/CategoryManager";

export default function Categories({ searchParams }) {
  return (
    <AdminShell title="Categories" href="/admin/categories">
      <CategoryManager searchParams={searchParams} />
    </AdminShell>
  );
}
