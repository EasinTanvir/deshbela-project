import MessageList from "@/components/pages/reporter/MessageList";
import ReporterShell from "@/components/pages/reporter/ReporterShell";

export default function Messages() {
  return (
    <ReporterShell title="Messages" href="/reporter/messages">
      <MessageList />
    </ReporterShell>
  );
}
