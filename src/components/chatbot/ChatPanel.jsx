import ChatInput from "@/components/chatbot/ChatInput";
import ChatMessageList from "@/components/chatbot/ChatMessageList";
import QuickActions from "@/components/chatbot/QuickActions";

export default function ChatPanel({ messages, pending, actions, onPick, onSend, onClose }) {
  return (
    <section
      aria-label="Deshbela assistant"
      className="fixed inset-x-3 bottom-24 z-50 flex h-[32rem] max-h-[calc(100vh-8rem)] flex-col border border-ink bg-paper shadow-lg sm:inset-x-auto sm:right-6 sm:w-96"
    >
      <header className="flex items-center justify-between border-b-4 border-double border-ink px-4 py-3">
        <div>
          <h2 className="font-serif text-lg font-bold leading-none text-ink">Ask Deshbela</h2>
          <p className="mt-1 text-xs text-muted">News assistant</p>
        </div>
        <button type="button" onClick={onClose} aria-label="Close assistant" className="px-2 text-xl leading-none text-ink hover:text-brand">
          &times;
        </button>
      </header>

      <ChatMessageList messages={messages} pending={pending} onNavigate={onClose} />
      <QuickActions actions={actions} disabled={pending} onPick={onPick} />
      <ChatInput disabled={pending} onSend={onSend} />
    </section>
  );
}
