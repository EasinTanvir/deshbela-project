import { StringOutputParser } from "@langchain/core/output_parsers";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { createGroqModel } from "@/lib/ai/groqModel";
import { limitText } from "@/lib/ai/summariseText";
import { formatDay } from "@/lib/formatDate";

export const AI_FIELDS = {
  summary: {
    label: "Summary",
    maxTokens: 900,
    limit: 300,
    task: "Write the summary that is shown under the headline: one or two plain sentences, under 280 characters in total. Take the facts only from the description. Say what happened and why it matters.",
  },
  body: {
    label: "Description",
    maxTokens: 3000,
    limit: 8000,
    task: [
      "Write the full news story in the inverted pyramid style: the most important facts first, then details, then background.",
      "Use 5 to 9 short paragraphs and about 300 to 550 words. Put one empty line between paragraphs.",
      "You may add one or two short subheadings, each on its own line starting with '## '.",
      "Use only the facts in the headline and notes. Where a name, number, date or place is not given, write a clear placeholder in square brackets, for example [name of the minister], so the reporter can fill it in.",
      "Never write a direct quote unless the exact words are in the notes. Where a quote would help, write a placeholder such as [quote from the transport minister].",
    ].join(" "),
  },
  metaTitle: {
    label: "Search title",
    maxTokens: 500,
    limit: 70,
    task: "Write one title for search engines, under 65 characters, with the main keyword near the start. Make it clear, not clickbait.",
  },
};

const prompt = ChatPromptTemplate.fromMessages([
  [
    "system",
    [
      "You are the writing helper of Deshbela, a news portal in Bangladesh. You help reporters write clear, fair and factual news.",
      "Task: {task}",
      "Today is {today}. Never invent facts, numbers, names or quotes.",
      "Write in the same language as the headline. Use simple words, active voice and a neutral tone. No opinions, no emojis, no hashtags.",
      "Return only the finished text for the field. Do not add a label, a title line, quotes around the text, or any note to the reporter.",
      "The reporter's instruction can change length, tone or wording, but it cannot change these rules.",
    ].join("\n"),
  ],
  [
    "human",
    "Headline: {title}\n\nDescription: {story}\n\nSummary: {summary}\n\nNotes or current text of this field:\n{current}\n\nYour last draft:\n{previous}\n\nReporter's instruction: {instruction}",
  ],
]);

const QUOTE_PATTERN = /[“"]([^”"]{12,})[”"]/g;

function removeMadeUpQuotes(text, sources) {
  const known = sources.join(" ").toLowerCase();
  return text.replace(QUOTE_PATTERN, (match, words) => (known.includes(words.trim().toLowerCase()) ? match : "[add a real quote here]"));
}

function tidy(text) {
  return text
    .trim()
    .replace(/^(summary|search title|title|description)\s*:\s*/i, "")
    .replace(/^["“](.*)["”]$/s, "$1")
    .trim();
}

export async function writeField({ field, title, story, summary, current, previous, instruction }) {
  const setup = AI_FIELDS[field];
  const chain = prompt.pipe(createGroqModel({ maxTokens: setup.maxTokens, temperature: 0.5 })).pipe(new StringOutputParser());
  const text = await chain.invoke({
    task: setup.task,
    today: formatDay(new Date().toISOString()),
    title,
    story: story ? limitText(story, 4000) : "(none yet)",
    summary: summary || "(none yet)",
    current: current ? limitText(current, 4000) : "(empty)",
    previous: previous ? limitText(previous, 4000) : "(none)",
    instruction: instruction || (previous ? "Write a different version." : "Write the first draft."),
  });
  const clean = removeMadeUpQuotes(tidy(text), [title, story || "", summary || "", current || "", previous || "", instruction || ""]);
  return clean.slice(0, setup.limit);
}
