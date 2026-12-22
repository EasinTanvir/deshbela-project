import { formatTaka } from "@/lib/earnings";
import { formatDay } from "@/lib/formatDate";
import { getPerformance, getRejectedWithFeedback, getReporterArticles, getStatusCounts } from "@/lib/reporterData";
import { planName } from "@/lib/subscription/plans";
import { getSubscription } from "@/lib/subscription/subscriptionData";

const LIST_LIMIT = 5;

function bullets(items) {
  return items.map(([label, value]) => `- ${label}: **${value}**`).join("\n");
}

function storyLink(article, note) {
  return { label: article.title, href: `/reporter/articles/${article.id}`, note };
}

export function buildReporterTools(user) {
  async function articleCounts() {
    const counts = await getStatusCounts(user.id);
    const total = counts.reduce((sum, item) => sum + item.count, 0);
    return {
      text: `Your stories\n${bullets([["All", total], ...counts.map((item) => [item.label, item.count])])}`,
      links: [{ label: "My articles", href: "/reporter/articles", note: "Every story you wrote" }],
    };
  }

  async function storiesToFix() {
    const rejected = await getRejectedWithFeedback(user.id);
    if (rejected.length === 0) return { text: "No story is waiting for changes. Well done.", links: [] };
    const notes = rejected
      .slice(0, LIST_LIMIT)
      .map((article) => `- **${article.title}**: ${article.feedback && article.feedback.comment ? article.feedback.comment : "No note from the editor."}`)
      .join("\n");
    return { text: `**${rejected.length}** stories need changes\n${notes}`, links: rejected.slice(0, LIST_LIMIT).map((article) => storyLink(article, "Sent back")) };
  }

  async function topStories() {
    const performance = await getPerformance(user.id);
    const top = performance.topArticles.slice(0, LIST_LIMIT);
    if (top.length === 0) return { text: "You have no published story yet.", links: [] };
    return {
      text: "Your most read stories",
      links: top.map((article) => ({ label: article.title, href: `/news/${article.slug}`, note: `${article.viewCount.toLocaleString("en-US")} views` })),
    };
  }

  async function performance() {
    const result = await getPerformance(user.id);
    return {
      text: `Your performance\n${bullets([
        ["Published stories", result.publishedCount],
        ["Total views", result.totalViews.toLocaleString("en-US")],
        ["Average views per story", result.averageViews.toLocaleString("en-US")],
        ["Approved by editors", result.approvalRate === null ? "no reviews yet" : `${result.approvalRate}%`],
      ])}`,
      links: [{ label: "Performance", href: "/reporter/performance", note: "Charts and sections" }],
    };
  }

  async function earnings() {
    const result = await getPerformance(user.id);
    if (result.payAmount <= 0) {
      return {
        text: "You are a regular reporter, so your stories do not earn money yet. Editors choose who to monetize, and subscribers are looked at first.",
        links: [{ label: "Earnings", href: "/reporter/earnings", note: "How earning works" }],
      };
    }
    return {
      text: `Your earnings\n${bullets([
        ["Rate", `${result.payAmount} taka per ${result.payViews.toLocaleString("en-US")} views`],
        ["Earned", formatTaka(result.earnings)],
        ["Paid", formatTaka(result.paid)],
        ["Due now", formatTaka(result.due)],
      ])}`,
      links: [{ label: "Earnings", href: "/reporter/earnings", note: "Payments you received" }],
    };
  }

  async function subscription() {
    const current = await getSubscription(user.id);
    if (!current || !current.isActive) {
      return { text: "You do not have an active subscription.", links: [{ label: "Subscription", href: "/reporter/subscription", note: "See the plans" }] };
    }
    return {
      text: `Your subscription\n${bullets([
        ["Plan", planName(current.plan)],
        ["Ends on", formatDay(current.endsAt)],
        ["Days left", current.daysLeft],
        ["Auto renew", current.autoRenew ? "on" : "off"],
      ])}`,
      links: [
        { label: "Subscription", href: "/reporter/subscription", note: "Renew or change auto renew" },
        { label: "Billing", href: "/reporter/billing", note: "Invoices" },
      ],
    };
  }

  async function findArticles({ query }) {
    const term = String(query || "").trim().toLowerCase();
    if (!term) return { text: "Tell me a word from the title.", links: [] };
    const found = (await getReporterArticles(user.id)).filter((article) => article.title.toLowerCase().includes(term)).slice(0, LIST_LIMIT);
    if (found.length === 0) return { text: `None of your stories matches "${query}".`, links: [] };
    return { text: `Your stories about "${query}"`, links: found.map((article) => storyLink(article, article.status.toLowerCase().replace("_", " "))) };
  }

  const noInput = { type: "object", properties: {} };

  return [
    { name: "getMyArticleCounts", description: "How many stories this reporter has, by status: draft, in review, sent back, scheduled, published.", parameters: noInput, run: articleCounts },
    { name: "getStoriesToFix", description: "Stories an editor sent back to this reporter, with the editor's note.", parameters: noInput, run: storiesToFix },
    { name: "getMyTopStories", description: "This reporter's most read published stories.", parameters: noInput, run: topStories },
    { name: "getMyPerformance", description: "Published count, total views, average views and approval rate of this reporter.", parameters: noInput, run: performance },
    { name: "getMyEarnings", description: "Money this reporter earned, was paid and is still due.", parameters: noInput, run: earnings },
    { name: "getMySubscription", description: "This reporter's subscription plan, end date, days left and auto renew.", parameters: noInput, run: subscription },
    {
      name: "findMyArticles",
      description: "Find one of this reporter's own stories by a word in the title.",
      parameters: { type: "object", properties: { query: { type: "string", description: "A word from the title" } }, required: ["query"] },
      run: findArticles,
    },
  ];
}

export const REPORTER_QUICK_TOOLS = {
  counts: "getMyArticleCounts",
  fix: "getStoriesToFix",
  top: "getMyTopStories",
  performance: "getMyPerformance",
  earnings: "getMyEarnings",
  plan: "getMySubscription",
};
