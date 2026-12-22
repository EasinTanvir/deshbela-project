"use server";

import { AI_FIELDS, writeField } from "@/lib/ai/articleWriter";
import { getCurrentUser } from "@/lib/currentUser";
import { canUseAiTools } from "@/lib/subscription/access";

const LIMIT_PER_MINUTE = 12;
const recentRequests = new Map();

function isOverLimit(userId) {
  const now = Date.now();
  const recent = (recentRequests.get(userId) || []).filter((time) => now - time < 60000);
  recent.push(now);
  recentRequests.set(userId, recent);
  return recent.length > LIMIT_PER_MINUTE;
}

function cleanText(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function writeWithAi(input) {
  const user = await getCurrentUser();
  if (!(await canUseAiTools(user))) {
    return { status: "error", message: "AI writing tools are part of the reporter subscription." };
  }

  const field = input && typeof input.field === "string" ? input.field : "";
  if (!AI_FIELDS[field]) return { status: "error", message: "This field has no AI helper." };

  const title = cleanText(input.title, 150);
  if (title.length < 10) return { status: "error", message: "Please write the headline first. The AI starts from it." };
  const story = field === "body" ? "" : cleanText(input.story, 8000);
  if (field === "summary" && story.split(/\s+/).filter(Boolean).length < 20) {
    return { status: "error", message: "Please write the description first. The summary is made from it." };
  }
  if (!process.env.GROQ_API_KEY) return { status: "error", message: "The AI helper is not set up yet." };
  if (isOverLimit(user.id)) return { status: "error", message: "Please wait a minute before asking again." };

  try {
    const text = await writeField({
      field,
      title,
      story,
      summary: field === "metaTitle" ? cleanText(input.summary, 300) : "",
      current: cleanText(input.current, 8000),
      previous: cleanText(input.previous, 8000),
      instruction: cleanText(input.instruction, 500),
    });
    if (!text) return { status: "error", message: "The AI gave an empty answer. Please try again." };
    return { status: "success", text };
  } catch {
    return { status: "error", message: "The AI helper could not answer. Please try again." };
  }
}
