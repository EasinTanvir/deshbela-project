"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { apiClient } from "@/lib/http/apiClient";

export default function SearchPopup() {
  const router = useRouter();
  const inputRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const text = query.trim();

  const close = () => {
    setOpen(false);
    setQuery("");
    setResults([]);
  };

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (event) => event.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (text.length < 2) return;
    let cancelled = false;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const { data } = await apiClient.get("/search", { params: { q: text } });
        if (!cancelled) setResults(data.results);
      } catch {
        if (!cancelled) setResults([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 300);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [text]);

  const submit = (event) => {
    event.preventDefault();
    if (!text) return;
    router.push(`/search?q=${encodeURIComponent(text)}`);
    close();
  };

  const shown = text.length >= 2 ? results : [];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search news"
        aria-expanded={open}
        className="flex h-10 shrink-0 items-center gap-2 px-2 text-sm font-semibold text-ink hover:text-brand"
      >
        <SearchIcon />
        <span className="hidden 2xl:inline">Search</span>
      </button>

      {open && (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Search news">
          <button type="button" aria-label="Close search" onClick={close} className="absolute inset-0 h-full w-full bg-ink/40" />

          <div className="relative border-b-2 border-ink bg-paper">
            <div className="mx-auto max-w-3xl px-4 py-5 sm:px-6">
              <form onSubmit={submit} role="search" className="flex items-center gap-3 border-b border-ink pb-2">
                <SearchIcon />
                <input
                  ref={inputRef}
                  type="text"
                  enterKeyHint="search"
                  name="q"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search news, topics or places"
                  aria-label="Search words"
                  autoComplete="off"
                  className="min-w-0 flex-1 bg-transparent py-2 font-serif text-xl text-ink outline-none placeholder:text-muted sm:text-2xl"
                />
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close search"
                  className="flex h-9 w-9 shrink-0 items-center justify-center text-3xl leading-none text-ink hover:text-brand"
                >
                  &times;
                </button>
              </form>

              <div className="mt-3 max-h-[60vh] overflow-y-auto text-sm" aria-live="polite">
                {text.length < 2 && <p className="py-2 text-muted">Type at least 2 letters. Press Enter to see every result.</p>}
                {text.length >= 2 && loading && shown.length === 0 && <p className="py-2 text-muted">Searching...</p>}
                {text.length >= 2 && !loading && shown.length === 0 && <p className="py-2 text-muted">No news found for &quot;{text}&quot;.</p>}

                {shown.length > 0 && (
                  <ul className="divide-y divide-line">
                    {shown.map((item) => (
                      <li key={item.id}>
                        <Link href={`/news/${item.slug}`} onClick={close} className="block py-3 hover:underline">
                          {item.category && (
                            <span className="block text-xs font-semibold uppercase tracking-wider text-brand">{item.category}</span>
                          )}
                          <span className="font-serif text-base font-semibold leading-snug text-ink">{item.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}

                {text && (
                  <Link
                    href={`/search?q=${encodeURIComponent(text)}`}
                    onClick={close}
                    className="mt-2 inline-block py-2 font-semibold text-brand hover:underline"
                  >
                    See all results for &quot;{text}&quot;
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5 shrink-0" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-4-4" strokeLinecap="round" />
    </svg>
  );
}
