"use client";

import { useState } from "react";

export default function ChatInput({ disabled, placeholder, onSend }) {
  const [value, setValue] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const text = value.trim();
    if (!text) return;
    onSend(text);
    setValue("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex border-t border-ink">
      <input
        type="text"
        value={value}
        maxLength={300}
        disabled={disabled}
        onChange={(event) => setValue(event.target.value)}
        placeholder={placeholder}
        aria-label="Your question"
        className="min-w-0 flex-1 bg-paper px-4 py-3 text-sm text-ink outline-none placeholder:text-muted"
      />
      <button
        type="submit"
        disabled={disabled || value.trim() === ""}
        className="bg-ink px-5 text-sm font-semibold uppercase tracking-wider text-paper hover:bg-brand disabled:opacity-50 in-data-[dashboard]:bg-primary in-data-[dashboard]:hover:bg-primary-dark"
      >
        Send
      </button>
    </form>
  );
}
