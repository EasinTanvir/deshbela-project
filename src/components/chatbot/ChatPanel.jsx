import ChatInput from "@/components/chatbot/ChatInput";
import ChatMessageList from "@/components/chatbot/ChatMessageList";
import QuickActions from "@/components/chatbot/QuickActions";

export default function ChatPanel({ title, subtitle, placeholder, messages, pending, actions, onPick, onSend, onClose }) {
  return (
    <section
      aria-label={title}
      className="fixed inset-x-3 bottom-20 z-50 flex h-[32rem] max-h-[calc(100vh-7rem)] flex-col border-2 border-ink bg-paper sm:inset-x-auto sm:right-6 sm:w-96 print:hidden in-data-[dashboard]:bottom-24 in-data-[dashboard]:overflow-hidden in-data-[dashboard]:rounded-2xl in-data-[dashboard]:border in-data-[dashboard]:shadow-lg"
    >
      <header className="flex items-center justify-between border-b-4 border-double border-ink px-4 py-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand in-data-[dashboard]:text-primary">{subtitle}</p>
          <h2 className="mt-1 font-serif text-xl font-black leading-none text-ink">{title}</h2>
        </div>
        <button type="button" onClick={onClose} aria-label="Close assistant" className="px-2 text-xl leading-none text-ink hover:text-brand">
          &times;
        </button>
      </header>

      <ChatMessageList messages={messages} pending={pending} onNavigate={onClose} />
      <QuickActions actions={actions} disabled={pending} onPick={onPick} />
      <ChatInput disabled={pending} placeholder={placeholder} onSend={onSend} />
    </section>
  );
}
