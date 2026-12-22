"use client";

import { useState, useTransition } from "react";
import ChatPanel from "@/components/chatbot/ChatPanel";

export default function ChatAssistant({ title, subtitle, placeholder, greeting, actions, onAsk, onQuickAction }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([greeting]);
  const [pending, startTransition] = useTransition();

  function addReply(reply) {
    setMessages((current) => [...current, { role: "assistant", text: reply.text, links: reply.links }]);
  }

  function handleSend(text) {
    const history = [...messages, { role: "user", text }];
    setMessages(history);
    startTransition(async () => {
      addReply(await onAsk(history.map(({ role, text: body }) => ({ role, text: body }))));
    });
  }

  function handlePick(item) {
    setMessages((current) => [...current, { role: "user", text: item.label }]);
    startTransition(async () => {
      addReply(await onQuickAction(item.action, item.category));
    });
  }

  return (
    <>
      {open && (
        <ChatPanel
          title={title}
          subtitle={subtitle}
          placeholder={placeholder}
          messages={messages}
          pending={pending}
          actions={actions}
          onPick={handlePick}
          onSend={handleSend}
          onClose={() => setOpen(false)}
        />
      )}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={open ? `Close ${title}` : `Open ${title}`}
        className="fixed bottom-5 right-4 z-50 flex h-11 items-center gap-2 border border-ink bg-ink px-4 text-sm font-semibold text-paper hover:bg-paper hover:text-ink sm:right-6 print:hidden in-data-[dashboard]:h-14 in-data-[dashboard]:w-14 in-data-[dashboard]:justify-center in-data-[dashboard]:rounded-full in-data-[dashboard]:border-0 in-data-[dashboard]:bg-primary in-data-[dashboard]:px-0 in-data-[dashboard]:shadow-lg in-data-[dashboard]:hover:bg-primary-dark in-data-[dashboard]:hover:text-paper"
      >
        {open ? (
          <>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5 in-data-[dashboard]:h-6 in-data-[dashboard]:w-6" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
            <span className="in-data-[dashboard]:hidden">Close</span>
          </>
        ) : (
          <>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5 in-data-[dashboard]:h-6 in-data-[dashboard]:w-6" aria-hidden="true">
              <path d="M4 5h16v11H9l-5 4z" strokeLinejoin="round" />
            </svg>
            <span className="in-data-[dashboard]:hidden">{title}</span>
          </>
        )}
      </button>
    </>
  );
}
