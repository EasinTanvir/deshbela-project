"use server";

import { runAssistant } from "@/lib/chatbot/assistant";
import { getCurrentUser } from "@/lib/currentUser";
import { reporterPrompt } from "@/lib/reporterChatbot/prompt";
import { buildReporterTools, REPORTER_QUICK_TOOLS } from "@/lib/reporterChatbot/tools";
import { isSubscribedReporter } from "@/lib/subscription/access";

const MAX_MESSAGES = 6;
const MAX_LENGTH = 400;
const LIMIT_PER_MINUTE = 20;
const recentRequests = new Map();
const LOCKED = { text: "Your assistant is part of the reporter subscription. Renew your plan to keep using it.", links: [{ label: "Subscription", href: "/reporter/subscription", note: "See the plans" }] };

function isOverLimit(userId) {
  const now = Date.now();
  const recent = (recentRequests.get(userId) || []).filter((time) => now - time < 60000);
  recent.push(now);
  recentRequests.set(userId, recent);
  return recent.length > LIMIT_PER_MINUTE;
}

function cleanHistory(history) {
  if (!Array.isArray(history)) return [];
  return history
    .filter((item) => item && (item.role === "user" || item.role === "assistant") && typeof item.text === "string")
    .slice(-MAX_MESSAGES)
    .map((item) => ({ role: item.role, text: item.text.slice(0, MAX_LENGTH) }));
}

async function subscribedReporter() {
  const user = await getCurrentUser();
  return (await isSubscribedReporter(user)) ? user : null;
}

export async function askReporterAssistant(history) {
  const user = await subscribedReporter();
  if (!user) return LOCKED;

  const messages = cleanHistory(history);
  if (messages.length === 0 || messages.at(-1).role !== "user") return { text: "Please type a question.", links: [] };
  if (!process.env.GROQ_API_KEY) return { text: "The assistant is not available right now. Please use the buttons above.", links: [] };
  if (isOverLimit(user.id)) return { text: "Please wait a minute before asking again.", links: [] };

  try {
    return await runAssistant(messages, { prompt: reporterPrompt(user.name), tools: buildReporterTools(user), maxToolCalls: 3, maxRounds: 3, maxTokens: 500 });
  } catch {
    return { text: "Sorry, I could not answer that. Please try again.", links: [] };
  }
}

export async function runReporterQuickAction(action) {
  const user = await subscribedReporter();
  if (!user) return LOCKED;

  const tool = buildReporterTools(user).find((item) => item.name === REPORTER_QUICK_TOOLS[action]);
  if (!tool) return { text: "I cannot do that.", links: [] };
  return tool.run({});
}
