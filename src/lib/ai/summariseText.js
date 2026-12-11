import { StringOutputParser } from "@langchain/core/output_parsers";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { createGroqModel } from "@/lib/ai/groqModel";

export const MAX_INPUT_CHARACTERS = 5000;
export const MAX_OUTPUT_TOKENS = 400;

const prompt = ChatPromptTemplate.fromMessages([
  [
    "system",
    "You summarise news stories for readers. Write {sentences} short, plain sentences in simple English. Use only facts from the story. Do not add opinions. Do not use bullet points or headings.",
  ],
  ["human", "Title: {title}\n\nStory:\n{text}"],
]);

export function limitText(text, maxCharacters = MAX_INPUT_CHARACTERS) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxCharacters) return clean;
  const cut = clean.slice(0, maxCharacters);
  const lastStop = cut.lastIndexOf(". ");
  return lastStop > maxCharacters / 2 ? cut.slice(0, lastStop + 1) : cut;
}

export async function summariseText({ title, text, sentences = 4 }) {
  const chain = prompt.pipe(createGroqModel({ maxTokens: MAX_OUTPUT_TOKENS })).pipe(new StringOutputParser());
  const summary = await chain.invoke({ title, text: limitText(text), sentences });
  return summary.trim();
}
