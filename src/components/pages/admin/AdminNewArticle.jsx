import AdminShell from "@/components/pages/admin/AdminShell";
import NewStaffArticleForm from "@/components/pages/admin/NewStaffArticleForm";

export default function AdminNewArticle() {
  return (
    <AdminShell title="New article" href="/admin/articles/new">
      <NewStaffArticleForm />
    </AdminShell>
  );
}
