import { createGroqModel } from "@/lib/ai/groqModel";

const RULES = [
  "You translate the text of Deshbela, a news website in Bangladesh, from English to Bangla.",
  "You get a JSON array of strings. Return only a JSON array of the same length and order, with each string translated.",
  "Use natural, simple Bangla as written in Bangladeshi newspapers.",
  "Keep names of people and places readable in Bangla script. Keep the brand name DESHBELA, email addresses, links and code as they are.",
  "Keep numbers as they are. Do not add notes, quotes or extra items.",
].join("\n");

function readArray(content) {
  const text = typeof content === "string" ? content : content.map((part) => part.text || "").join("");
  const start = text.indexOf("[");
  const end = text.lastIndexOf("]");
  if (start === -1 || end <= start) return null;
  try {
    const items = JSON.parse(text.slice(start, end + 1));
    return Array.isArray(items) ? items : null;
  } catch {
    return null;
  }
}

export async function translateToBangla(texts) {
  const model = createGroqModel({ maxTokens: 8000, temperature: 0 });
  const reply = await model.invoke([
    ["system", RULES],
    ["human", JSON.stringify(texts)],
  ]);
  const items = readArray(reply.content);
  if (!items || items.length !== texts.length) return [];
  return items.map((item) => (typeof item === "string" ? item.trim() : ""));
}
