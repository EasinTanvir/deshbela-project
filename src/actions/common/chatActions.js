"use server";

import { headers } from "next/headers";
import { runAssistant } from "@/lib/chatbot/assistant";
import { runTool } from "@/lib/chatbot/tools";

const MAX_MESSAGES = 6;
const MAX_LENGTH = 300;
const LIMIT_PER_MINUTE = 10;
const recentRequests = new Map();

const QUICK_ACTIONS = {
  reporter: { tool: "howToBecomeReporter" },
  breaking: { tool: "getBreakingNews" },
  latest: { tool: "getLatestNews" },
};

async function isOverLimit() {
  const headerList = await headers();
  const client = headerList.get("x-forwarded-for") || "local";
  const now = Date.now();
  const recent = (recentRequests.get(client) || []).filter((time) => now - time < 60000);
  recent.push(now);
  recentRequests.set(client, recent);
  return recent.length > LIMIT_PER_MINUTE;
}

function cleanHistory(history) {
  if (!Array.isArray(history)) return [];
  return history
    .filter((item) => item && (item.role === "user" || item.role === "assistant") && typeof item.text === "string")
    .slice(-MAX_MESSAGES)
    .map((item) => ({ role: item.role, text: item.text.slice(0, MAX_LENGTH) }));
}

export async function askAssistant(history) {
  const messages = cleanHistory(history);
  if (messages.length === 0 || messages.at(-1).role !== "user") return { text: "Please type a question.", links: [] };

  if (!process.env.GROQ_API_KEY) return { text: "The assistant is not available right now. Please use the buttons above.", links: [] };
  if (await isOverLimit()) return { text: "Please wait a minute before asking again.", links: [] };

  try {
    return await runAssistant(messages);
  } catch {
    return { text: "Sorry, I could not answer that. Please try again.", links: [] };
  }
}

export async function runQuickAction(action, category) {
  if (action === "category" && typeof category === "string") return runTool("getCategoryNews", { category });
  const quick = QUICK_ACTIONS[action];
  if (!quick) return { text: "I cannot do that.", links: [] };
  return runTool(quick.tool);
}
