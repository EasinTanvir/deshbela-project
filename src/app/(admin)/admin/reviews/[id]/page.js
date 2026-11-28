import ReviewArticle from "@/components/pages/admin/ReviewArticle";
import { getArticleIds } from "@/lib/adminArticleData";

export const metadata = {
  title: "Review article",
  robots: { index: false },
};

export async function generateStaticParams() {
  return getArticleIds();
}

export default function ReviewArticlePage({ params }) {
  return <ReviewArticle params={params} />;
}
