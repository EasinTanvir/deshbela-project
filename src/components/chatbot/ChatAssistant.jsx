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
        className="fixed bottom-5 right-5 z-50 flex print:hidden h-14 w-14 items-center justify-center rounded-full bg-brand text-paper shadow-lg hover:bg-brand-dark sm:right-6 in-data-[dashboard]:bg-primary in-data-[dashboard]:hover:bg-primary-dark"
      >
        {open ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6" aria-hidden="true">
            <path d="M4 5h16v11H9l-5 4z" strokeLinejoin="round" />
          </svg>
        )}
      </button>
    </>
  );
}
