import StaffArticleEditor from "@/components/pages/admin/StaffArticleEditor";

export const metadata = {
  title: "Edit article",
  robots: { index: false },
};

export default function AdminEditArticlePage({ params }) {
  return <StaffArticleEditor params={params} />;
}
