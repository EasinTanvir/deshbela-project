import ReviewDesk from "@/components/pages/admin/ReviewDesk";
import { getArticleIds } from "@/lib/adminArticleData";

export const metadata = {
  title: "Review article",
  robots: { index: false },
};

export async function generateStaticParams() {
  return getArticleIds();
}

export default function ReviewArticlePage({ params }) {
  return <ReviewDesk params={params} />;
}
