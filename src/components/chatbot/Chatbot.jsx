import { getMainCategories } from "@/lib/siteData";
import ChatAssistant from "@/components/chatbot/ChatAssistant";

const PREFERRED = ["sports", "politics", "national"];

export default async function Chatbot() {
  const categories = await getMainCategories();
  const preferred = PREFERRED.map((slug) => categories.find((category) => category.slug === slug)).filter(Boolean);
  const rest = categories.filter((category) => !preferred.includes(category));
  const shown = [...preferred, ...rest].slice(0, 3).map((category) => ({ name: category.name }));

  return <ChatAssistant categories={shown} />;
}
