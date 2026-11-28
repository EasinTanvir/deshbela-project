import AdminEditArticle from "@/components/pages/admin/AdminEditArticle";
import { getArticleIds } from "@/lib/adminArticleData";

export const metadata = {
  title: "Edit article",
  robots: { index: false },
};

export async function generateStaticParams() {
  return getArticleIds();
}

export default function AdminEditArticlePage({ params }) {
  return <AdminEditArticle params={params} />;
}
