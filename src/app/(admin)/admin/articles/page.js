import AllArticles from "@/components/pages/admin/AllArticles";

export const metadata = {
  title: "Articles",
  robots: { index: false },
};

export default function AdminArticlesPage({ searchParams }) {
  return <AllArticles searchParams={searchParams} />;
}
