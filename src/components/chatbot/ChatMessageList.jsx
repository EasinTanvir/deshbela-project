"use client";

import { useEffect, useRef } from "react";
import ChatMessage from "@/components/chatbot/ChatMessage";

export default function ChatMessageList({ messages, pending, onNavigate }) {
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, pending]);

  return (
    <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
      {messages.map((message, index) => (
        <ChatMessage key={index} message={message} onNavigate={onNavigate} />
      ))}
      {pending && <p className="text-xs text-muted">Typing...</p>}
      <div ref={endRef} />
    </div>
  );
}
