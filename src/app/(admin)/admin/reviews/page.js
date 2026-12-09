import ReviewQueueList from "@/components/pages/admin/ReviewQueueList";

export const metadata = {
  title: "Review queue",
  robots: { index: false },
};

export default function ReviewQueuePage() {
  return <ReviewQueueList />;
}
