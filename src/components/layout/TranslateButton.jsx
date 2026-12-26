"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { apiClient } from "@/lib/http/apiClient";

const SAVED_LANGUAGE_KEY = "deshbela-language";
const TRANSLATOR_OPTIONS = { sourceLanguage: "en", targetLanguage: "bn" };
const SKIPPED_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "CODE"]);
const GROUP_SIZE = 40;
const FAILED = "Bangla could not be loaded. Please try again.";
const BANGLA_DIGITS = "০১২৩৪৫৬৭৮৯";
const BANGLA_TIME = { am: "এএম", pm: "পিএম" };
const FIXED_WORDS = { Facebook: "ফেসবুক", YouTube: "ইউটিউব", X: "এক্স", Instagram: "ইনস্টাগ্রাম", LinkedIn: "লিংকডইন" };

function hasLetters(text) {
  return /[A-Za-z]/.test(text);
}

function banglaNumbers(text) {
  return text
    .replace(/(\d)\s*(am|pm)\b/gi, (match, digit, period) => `${digit} ${BANGLA_TIME[period.toLowerCase()]}`)
    .replace(/\d/g, (digit) => BANGLA_DIGITS[digit]);
}

function findEnglishText(originals, translations) {
  const found = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || SKIPPED_TAGS.has(parent.tagName) || parent.closest("[data-no-translate]")) {
        return NodeFilter.FILTER_REJECT;
      }
      if (!/[A-Za-z0-9]/.test(node.nodeValue)) return NodeFilter.FILTER_REJECT;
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

function findEnglishPlaceholders(placeholders) {
  return [...document.querySelectorAll("[placeholder]")].filter((field) => {
    if (field.closest("[data-no-translate]") || !hasLetters(field.placeholder)) return false;
    if (placeholders.get(field)?.translated === field.placeholder) return false;
    placeholders.set(field, { original: field.placeholder, translated: null });
    return true;
  });
}

async function chromeTranslator() {
  if (!("Translator" in self)) return null;
  try {
    if ((await self.Translator.availability(TRANSLATOR_OPTIONS)) !== "available") return null;
    return await self.Translator.create(TRANSLATOR_OPTIONS);
  } catch {
    return null;
  }
}

async function askServer(texts) {
  const { data } = await apiClient.post("/translate", { texts }, { timeout: 60000 });
  return data.translations || {};
}

export default function TranslateButton() {
  const [language, setLanguage] = useState("en");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const translatorRef = useRef(undefined);
  const originalsRef = useRef(new Map());
  const translationsRef = useRef(new Map());
  const placeholdersRef = useRef(new Map());
  const cacheRef = useRef(new Map());
  const queueRef = useRef(Promise.resolve());

  function requestText(texts) {
    const cache = cacheRef.current;
    const missing = texts.filter((text) => !cache.has(text));
    const translator = translatorRef.current;

    if (translator) {
      for (const text of missing) cache.set(text, translator.translate(text).catch(() => text));
      return;
    }

    for (let start = 0; start < missing.length; start += GROUP_SIZE) {
      const group = missing.slice(start, start + GROUP_SIZE);
      const reply = queueRef.current.then(() => askServer(group));
      queueRef.current = reply.catch(() => {});
      for (const text of group) {
        cache.set(
          text,
          reply.then(
            (found) => found[text] || text,
            () => {
              cache.delete(text);
              setMessage(FAILED);
              return text;
            },
          ),
        );
      }
    }
  }

  async function translatePage() {
    const nodes = findEnglishText(originalsRef.current, translationsRef.current);
    const fields = findEnglishPlaceholders(placeholdersRef.current);
    const texts = nodes.map((node) => originalsRef.current.get(node).trim()).filter((text) => hasLetters(text) && !FIXED_WORDS[text]);
    const hints = fields.map((field) => placeholdersRef.current.get(field).original);
    requestText([...new Set([...texts, ...hints])]);

    await Promise.all(
      fields.map(async (field) => {
        const saved = placeholdersRef.current.get(field);
        const translated = banglaNumbers(await cacheRef.current.get(saved.original));
        if (field.placeholder !== saved.original) return;
        field.placeholder = translated;
        saved.translated = translated;
      }),
    );

    await Promise.all(
      nodes.map(async (node) => {
        const original = originalsRef.current.get(node);
        const text = original.trim();
        const found = FIXED_WORDS[text] || (hasLetters(text) ? await cacheRef.current.get(text) : text);
        const translated = banglaNumbers(found);
        if (node.nodeValue !== original || translated === text) return;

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
    for (const [field, saved] of placeholdersRef.current) {
      if (field.isConnected && saved.translated === field.placeholder) field.placeholder = saved.original;
    }
    originalsRef.current = new Map();
    translationsRef.current = new Map();
    placeholdersRef.current = new Map();
    document.documentElement.lang = "en";
    localStorage.setItem(SAVED_LANGUAGE_KEY, "en");
    setLanguage("en");
  }

  async function loadBangla() {
    if (translatorRef.current === undefined) translatorRef.current = await chromeTranslator();
    document.documentElement.lang = "bn";
    localStorage.setItem(SAVED_LANGUAGE_KEY, "bn");
    setLanguage("bn");
    await translatePage();
  }

  async function showBangla() {
    setBusy(true);
    setMessage("");
    try {
      await loadBangla();
    } catch {
      setMessage(FAILED);
    } finally {
      setBusy(false);
    }
  }

  const restoreBangla = useEffectEvent(() => showBangla());

  const translateNewText = useEffectEvent(() => translatePage());

  useEffect(() => {
    if (localStorage.getItem(SAVED_LANGUAGE_KEY) !== "bn") return;
    const timer = setTimeout(restoreBangla, 0);
    return () => clearTimeout(timer);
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
          className="absolute right-0 top-6 z-50 w-64 max-w-[80vw] border border-line bg-paper p-3 text-xs text-ink"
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
