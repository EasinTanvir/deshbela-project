import { askAdminAssistant, runAdminQuickAction } from "@/actions/admin/adminChatActions";
import ChatAssistant from "@/components/chatbot/ChatAssistant";
import { ADMIN_GREETING, ADMIN_QUICK_ACTIONS } from "@/components/chatbot/adminQuickActions";
import { getCurrentUser, isAdmin } from "@/lib/currentUser";

export default async function AdminChatbot() {
  const user = await getCurrentUser();
  if (!user || !isAdmin(user)) return null;

  return (
    <ChatAssistant
      title="Admin assistant"
      subtitle="Site numbers and queues"
      placeholder="Ask about posts, users, queues"
      greeting={ADMIN_GREETING}
      actions={ADMIN_QUICK_ACTIONS}
      onAsk={askAdminAssistant}
      onQuickAction={runAdminQuickAction}
    />
  );
}
