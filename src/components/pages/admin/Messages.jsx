import AdminShell from "@/components/pages/admin/AdminShell";
import MessageInbox from "@/components/pages/admin/MessageInbox";

export default function Messages() {
  return (
    <AdminShell title="Messages" href="/admin/messages">
      <MessageInbox />
    </AdminShell>
  );
}
