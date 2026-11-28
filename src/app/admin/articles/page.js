import AdminArticles from "@/components/pages/admin/AdminArticles";

export const metadata = {
  title: "Articles",
  robots: { index: false },
};

export default function AdminArticlesPage({ searchParams }) {
  return <AdminArticles searchParams={searchParams} />;
}
