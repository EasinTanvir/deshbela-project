import ReviewDesk from "@/components/pages/admin/ReviewDesk";

export const metadata = {
  title: "Review article",
  robots: { index: false },
};

export default function ReviewArticlePage({ params }) {
  return <ReviewDesk params={params} />;
}
