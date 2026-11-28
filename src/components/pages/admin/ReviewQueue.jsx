import AdminShell from "@/components/pages/admin/AdminShell";
import ReviewQueueList from "@/components/pages/admin/ReviewQueueList";

export default function ReviewQueue({ searchParams }) {
  return (
    <AdminShell title="Review queue" href="/admin/reviews">
      <ReviewQueueList searchParams={searchParams} />
    </AdminShell>
  );
}
