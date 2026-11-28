import NewStaffArticleForm from "@/components/pages/admin/NewStaffArticleForm";

export const metadata = {
  title: "New article",
  robots: { index: false },
};

export default function AdminNewArticlePage() {
  return <NewStaffArticleForm />;
}
