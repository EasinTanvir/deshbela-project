import AdminShell from "@/components/pages/admin/AdminShell";
import StaffArticleEditor from "@/components/pages/admin/StaffArticleEditor";

export default function AdminEditArticle({ params }) {
  return (
    <AdminShell
      title="Edit article"
      menuHref="/admin/articles"
      parent={{ label: "Articles", href: "/admin/articles" }}
    >
      <StaffArticleEditor params={params} />
    </AdminShell>
  );
}
