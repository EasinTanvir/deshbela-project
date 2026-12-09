import CommentModeration from "@/components/pages/admin/CommentModeration";

export const metadata = {
  title: "Comments",
  robots: { index: false },
};

export default function CommentsPage() {
  return <CommentModeration />;
}
