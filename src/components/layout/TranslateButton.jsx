"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";

const SAVED_LANGUAGE_KEY = "deshbela-language";
const TRANSLATOR_OPTIONS = { sourceLanguage: "en", targetLanguage: "bn" };
const SKIPPED_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "CODE"]);
const NOT_SUPPORTED = "Translation needs Chrome on a computer. You can also right-click and choose Translate.";

function findEnglishText(originals, translations) {
  const found = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || SKIPPED_TAGS.has(parent.tagName) || parent.closest("[data-no-translate]")) {
        return NodeFilter.FILTER_REJECT;
      }
      if (!/[A-Za-z]/.test(node.nodeValue)) return NodeFilter.FILTER_REJECT;
      if (translations.get(node) === node.nodeValue) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  while (walker.nextNode()) {
    const node = walker.currentNode;
    originals.set(node, node.nodeValue);
    found.push(node);
  }
  return found;
}

export default function TranslateButton() {
  const [language, setLanguage] = useState("en");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const translatorRef = useRef(null);
  const originalsRef = useRef(new Map());
  const translationsRef = useRef(new Map());
  const cacheRef = useRef(new Map());

  async function translatePage() {
    const translator = translatorRef.current;
    if (!translator) return;

    const nodes = findEnglishText(originalsRef.current, translationsRef.current);
    await Promise.all(
      nodes.map(async (node) => {
        const original = originalsRef.current.get(node);
        const text = original.trim();
        if (!cacheRef.current.has(text)) {
          cacheRef.current.set(text, translator.translate(text).catch(() => text));
        }
        const translated = await cacheRef.current.get(text);
        if (node.nodeValue !== original) return;

        const start = original.match(/^\s*/)[0];
        const end = original.match(/\s*$/)[0];
        node.nodeValue = `${start}${translated}${end}`;
        translationsRef.current.set(node, node.nodeValue);
      }),
    );
  }

  function showEnglish() {
    for (const [node, original] of originalsRef.current) {
      if (node.isConnected && translationsRef.current.get(node) === node.nodeValue) {
        node.nodeValue = original;
      }
    }
    originalsRef.current = new Map();
    translationsRef.current = new Map();
    document.documentElement.lang = "en";
    localStorage.setItem(SAVED_LANGUAGE_KEY, "en");
    setLanguage("en");
  }

  async function loadBangla() {
    translatorRef.current ??= await self.Translator.create(TRANSLATOR_OPTIONS);
    document.documentElement.lang = "bn";
    localStorage.setItem(SAVED_LANGUAGE_KEY, "bn");
    setLanguage("bn");
    await translatePage();
  }

  async function showBangla() {
    if (!("Translator" in self)) {
      setMessage(NOT_SUPPORTED);
      return;
    }

    setBusy(true);
    setMessage("");
    try {
      if ((await self.Translator.availability(TRANSLATOR_OPTIONS)) === "unavailable") {
        setMessage(NOT_SUPPORTED);
        return;
      }
      await loadBangla();
    } catch {
      setMessage("Bangla could not be loaded. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  const restoreBangla = useEffectEvent(() => loadBangla().catch(() => {}));

  const translateNewText = useEffectEvent(() => translatePage());

  useEffect(() => {
    if (localStorage.getItem(SAVED_LANGUAGE_KEY) !== "bn" || !("Translator" in self)) return;
    self.Translator.availability(TRANSLATOR_OPTIONS).then((state) => {
      if (state === "available") restoreBangla();
    });
  }, []);

  useEffect(() => {
    if (language !== "bn") return;

    let timer;
    const observer = new MutationObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(translateNewText, 400);
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [language]);

  return (
    <div className="relative" data-no-translate>
      <button
        type="button"
        onClick={language === "bn" ? showEnglish : showBangla}
        disabled={busy}
        className="font-semibold text-ink hover:underline disabled:opacity-60"
      >
        {busy ? "Translating..." : language === "bn" ? "English" : <span lang="bn">বাংলা</span>}
      </button>
      {message && (
        <p
          role="status"
          className="absolute right-0 top-6 z-50 w-64 border border-line bg-paper p-3 text-xs text-ink"
        >
          {message}
          <button type="button" onClick={() => setMessage("")} className="mt-2 block font-semibold hover:underline">
            Close
          </button>
        </p>
      )}
    </div>
  );
}
