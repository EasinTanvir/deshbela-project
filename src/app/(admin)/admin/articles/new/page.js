import AdminNewArticle from "@/components/pages/admin/AdminNewArticle";

export const metadata = {
  title: "New article",
  robots: { index: false },
};

export default function AdminNewArticlePage() {
  return <AdminNewArticle />;
}
