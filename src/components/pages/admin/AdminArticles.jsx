import AdminShell from "@/components/pages/admin/AdminShell";
import AllArticles from "@/components/pages/admin/AllArticles";

export default function AdminArticles({ searchParams }) {
  return (
    <AdminShell title="Articles" href="/admin/articles">
      <AllArticles searchParams={searchParams} />
    </AdminShell>
  );
}
