"use server";

import { runAssistant } from "@/lib/chatbot/assistant";
import { adminPrompt } from "@/lib/adminChatbot/prompt";
import { adminQuickTools, adminTools } from "@/lib/adminChatbot/tools";
import { getCurrentUser, isAdmin } from "@/lib/currentUser";

const MAX_MESSAGES = 6;
const MAX_LENGTH = 300;
const LIMIT_PER_MINUTE = 20;
const recentRequests = new Map();

const adminSetup = { prompt: adminPrompt, tools: adminTools, maxToolCalls: 3, maxRounds: 3, maxTokens: 400 };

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

async function requireAdminUser() {
  const user = await getCurrentUser();
  return user && isAdmin(user) ? user : null;
}

export async function askAdminAssistant(history) {
  const user = await requireAdminUser();
  if (!user) return { text: "Only the administrator can use this assistant.", links: [] };

  const messages = cleanHistory(history);
  if (messages.length === 0 || messages.at(-1).role !== "user") return { text: "Please type a question.", links: [] };
  if (!process.env.GROQ_API_KEY) return { text: "The assistant is not available right now. Please use the buttons above.", links: [] };
  if (isOverLimit(user.id)) return { text: "Please wait a minute before asking again.", links: [] };

  try {
    return await runAssistant(messages, adminSetup);
  } catch {
    return { text: "Sorry, I could not answer that. Please try again.", links: [] };
  }
}

export async function runAdminQuickAction(action) {
  const user = await requireAdminUser();
  if (!user) return { text: "Only the administrator can use this assistant.", links: [] };

  const tool = adminTools.find((item) => item.name === adminQuickTools[action]);
  if (!tool) return { text: "I cannot do that.", links: [] };
  return tool.run({});
}
