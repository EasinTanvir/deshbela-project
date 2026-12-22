import { askReporterAssistant, runReporterQuickAction } from "@/actions/reporter/reporterChatActions";
import ChatAssistant from "@/components/chatbot/ChatAssistant";
import { REPORTER_QUICK_ACTIONS, reporterGreeting } from "@/components/chatbot/reporterQuickActions";
import { getCurrentUser } from "@/lib/currentUser";
import { isSubscribedReporter } from "@/lib/subscription/access";

export default async function ReporterChatbot() {
  const user = await getCurrentUser();
  if (!(await isSubscribedReporter(user))) return null;

  return (
    <ChatAssistant
      title="My assistant"
      subtitle="Your stories and numbers"
      placeholder="Ask about your stories or a headline"
      greeting={reporterGreeting(user.name)}
      actions={REPORTER_QUICK_ACTIONS}
      onAsk={askReporterAssistant}
      onQuickAction={runReporterQuickAction}
    />
  );
}
