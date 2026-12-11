"use server";

import { getCurrentUser } from "@/lib/currentUser";
import { getArticleTextForSummary } from "@/lib/articleData";
import { summariseText } from "@/lib/ai/summariseText";

const summaryCache = new Map();
const recentRequests = new Map();
const LIMIT_PER_MINUTE = 5;

function isOverLimit(userId) {
  const now = Date.now();
  const recent = (recentRequests.get(userId) || []).filter((time) => now - time < 60000);
  recent.push(now);
  recentRequests.set(userId, recent);
  return recent.length > LIMIT_PER_MINUTE;
}

export async function summariseArticle(formData) {
  const user = await getCurrentUser();
  if (!user) return { status: "error", message: "Log in to get the summary." };

  if (!process.env.GROQ_API_KEY) return { status: "error", message: "The summary is not available right now." };

  const articleId = formData.get("articleId");
  if (typeof articleId !== "string" || articleId === "") return { status: "error", message: "This story was not found." };

  const article = await getArticleTextForSummary(articleId);
  if (!article) return { status: "error", message: "This story was not found." };

  const cached = summaryCache.get(article.cacheKey);
  if (cached) return { status: "success", summary: cached };

  if (isOverLimit(user.id)) return { status: "error", message: "Please wait a minute before asking again." };

  try {
    const summary = await summariseText({ title: article.title, text: article.text });
    if (!summary) return { status: "error", message: "The summary could not be written. Please try again." };
    summaryCache.set(article.cacheKey, summary);
    return { status: "success", summary };
  } catch {
    return { status: "error", message: "The summary could not be written. Please try again." };
  }
}
