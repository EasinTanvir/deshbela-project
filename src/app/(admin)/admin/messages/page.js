import MessageInbox from "@/components/pages/admin/MessageInbox";

export const metadata = {
  title: "Messages",
  robots: { index: false },
};

export default function MessagesPage() {
  return <MessageInbox />;
}
