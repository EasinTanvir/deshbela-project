import AdminShell from "@/components/pages/admin/AdminShell";
import ReviewDesk from "@/components/pages/admin/ReviewDesk";

export default function ReviewArticle({ params }) {
  return (
    <AdminShell
      title="Review article"
      menuHref="/admin/reviews"
      parent={{ label: "Review queue", href: "/admin/reviews" }}
    >
      <ReviewDesk params={params} />
    </AdminShell>
  );
}
