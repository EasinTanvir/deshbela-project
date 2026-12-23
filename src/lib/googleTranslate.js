const TRANSLATE_URL = "https://translate.googleapis.com/translate_a/t?client=gtx&sl=en&tl=bn";

export async function googleTranslate(texts) {
  const body = new URLSearchParams();
  for (const text of texts) body.append("q", text);

  const response = await fetch(TRANSLATE_URL, { method: "POST", body, signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error("Google Translate did not answer.");

  const items = await response.json();
  if (!Array.isArray(items) || items.length !== texts.length) throw new Error("Google Translate sent a wrong answer.");
  return items.map((item) => (Array.isArray(item) ? item[0] : item)).map((item) => (typeof item === "string" ? item : ""));
}
