import { askAssistant, runQuickAction } from "@/actions/common/chatActions";
import { getMainCategories } from "@/lib/siteData";
import ChatAssistant from "@/components/chatbot/ChatAssistant";
import { buildQuickActions, GREETING } from "@/components/chatbot/quickActions";

const PREFERRED = ["sports", "politics", "national"];

export default async function Chatbot() {
  const categories = await getMainCategories();
  const preferred = PREFERRED.map((slug) => categories.find((category) => category.slug === slug)).filter(Boolean);
  const rest = categories.filter((category) => !preferred.includes(category));
  const shown = [...preferred, ...rest].slice(0, 3).map((category) => ({ name: category.name }));

  return (
    <ChatAssistant
      title="Ask Deshbela"
      subtitle="News assistant"
      placeholder="Ask about Deshbela news"
      greeting={GREETING}
      actions={buildQuickActions(shown)}
      onAsk={askAssistant}
      onQuickAction={runQuickAction}
    />
  );
}
