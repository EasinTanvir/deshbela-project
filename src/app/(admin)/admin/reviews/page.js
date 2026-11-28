import ReviewQueue from "@/components/pages/admin/ReviewQueue";

export const metadata = {
  title: "Review queue",
  robots: { index: false },
};

export default function ReviewQueuePage({ searchParams }) {
  return <ReviewQueue searchParams={searchParams} />;
}
