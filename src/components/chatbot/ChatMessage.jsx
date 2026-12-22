import ChatMarkdown from "@/components/chatbot/ChatMarkdown";
import ChatLinks from "@/components/chatbot/ChatLinks";

export default function ChatMessage({ message, onNavigate }) {
  const isUser = message.role === "user";

  return (
    <div className={isUser ? "flex justify-end" : "flex justify-start"}>
      <div className={isUser ? "max-w-[85%] bg-ink px-3 py-2 text-sm text-paper in-data-[dashboard]:rounded-lg in-data-[dashboard]:bg-primary" : "max-w-[92%] border-l-2 border-ink bg-surface px-3 py-2 text-sm text-ink in-data-[dashboard]:rounded-lg in-data-[dashboard]:border in-data-[dashboard]:border-line"}>
        {isUser ? <p className="whitespace-pre-line leading-relaxed">{message.text}</p> : <ChatMarkdown text={message.text} />}
        <ChatLinks links={message.links || []} onNavigate={onNavigate} />
      </div>
    </div>
  );
}
