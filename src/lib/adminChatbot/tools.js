import { count, desc, eq, gt, ilike, or, sum } from "drizzle-orm";
import { db } from "@/db";
import { articles, comments, reporterProfiles, roles, users } from "@/db/schema";
import { queryArticles } from "@/lib/articleHelpers";
import { getArticleCounts } from "@/lib/adminArticleData";
import { getApplications } from "@/lib/applicationData";
import { getReporterEarnings } from "@/lib/earningsData";
import { formatTaka } from "@/lib/earnings";
import { getAdvertiserInquiries, getContactMessages } from "@/lib/messageData";
import { formatDay } from "@/lib/formatDate";
import { getReviewQueue } from "@/lib/reviewData";
import { discountLabel, planName } from "@/lib/subscription/plans";
import { getRunningDiscounts } from "@/lib/subscription/discountData";
import { getSubscribers, getSubscriptionStats } from "@/lib/subscription/subscriptionData";
import { getSubscriptionSettings } from "@/lib/subscription/subscriptionSettings";

const LIST_LIMIT = 5;

function bullets(items) {
  return items.map(([label, value]) => `- ${label}: **${value}**`).join("\n");
}

async function articleStats() {
  const counts = await getArticleCounts();
  const [views] = await db
    .select({ total: sum(articles.viewCount) })
    .from(articles)
    .where(eq(articles.status, "PUBLISHED"));
  const total = counts.reduce((all, item) => all + item.count, 0);
  const lines = [["All posts", total], ...counts.map((item) => [item.label, item.count]), ["Views on published posts", Number(views.total || 0)]];
  return { text: `Posts\n${bullets(lines)}`, links: [{ label: "All articles", href: "/admin/articles", note: "Article list" }] };
}

async function reviewQueue() {
  const queue = await getReviewQueue();
  if (queue.length === 0) return { text: "The review queue is empty.", links: [] };
  return {
    text: `**${queue.length}** posts waiting for review`,
    links: queue.slice(0, LIST_LIMIT).map((article) => ({
      label: article.title,
      href: `/admin/reviews/${article.id}`,
      note: article.authorNames.join(", ") || "Staff",
    })),
  };
}

async function peopleStats() {
  const rows = await db
    .select({ roleName: roles.name, status: users.status, total: count() })
    .from(users)
    .innerJoin(roles, eq(roles.id, users.roleId))
    .groupBy(roles.name, users.status);
  const [monetized] = await db
    .select({ total: count() })
    .from(reporterProfiles)
    .innerJoin(users, eq(users.id, reporterProfiles.userId))
    .where(gt(reporterProfiles.payAmount, 0));

  const byRole = new Map();
  let blocked = 0;
  for (const row of rows) {
    byRole.set(row.roleName, (byRole.get(row.roleName) || 0) + row.total);
    if (row.status !== "ACTIVE") blocked += row.total;
  }
  const allUsers = [...byRole.values()].reduce((all, value) => all + value, 0);
  const reporters = [...byRole.entries()].filter(([name]) => name.toLowerCase().includes("reporter")).reduce((all, [, value]) => all + value, 0);
  const lines = [
    ["All users", allUsers],
    ...byRole.entries(),
    ["Monetized reporters", monetized.total],
    ["Regular reporters", Math.max(0, reporters - monetized.total)],
    ["Blocked or inactive users", blocked],
  ];
  return { text: `People\n${bullets(lines)}`, links: [{ label: "Users and roles", href: "/admin/users", note: "Manage people" }] };
}

async function reporterApplications() {
  const pending = (await getApplications()).filter((item) => item.status === "PENDING");
  if (pending.length === 0) return { text: "No reporter application is waiting.", links: [] };
  return {
    text: `**${pending.length}** reporter applications waiting\n${pending.slice(0, LIST_LIMIT).map((item) => `- ${item.name}`).join("\n")}`,
    links: [{ label: "Reporter applications", href: "/admin/applications", note: "Review requests" }],
  };
}

async function earningsSummary() {
  const rows = (await getReporterEarnings()).filter((row) => row.isApproved);
  if (rows.length === 0) return { text: "No monetized reporter yet.", links: [] };
  const earned = rows.reduce((all, row) => all + row.earned, 0);
  const paid = rows.reduce((all, row) => all + row.paid, 0);
  const due = rows.reduce((all, row) => all + row.due, 0);
  const owed = rows.filter((row) => row.due > 0).sort((a, b) => b.due - a.due).slice(0, LIST_LIMIT);
  return {
    text: `Monetized reporters: **${rows.length}**\n${bullets([["Earned", formatTaka(earned)], ["Paid", formatTaka(paid)], ["Still due", formatTaka(due)]])}`,
    links: owed.map((row) => ({ label: row.name, href: `/admin/earnings/${row.userId}`, note: `Due ${formatTaka(row.due)}` })),
  };
}

async function commentStats() {
  const rows = await db.select({ status: comments.status, total: count() }).from(comments).groupBy(comments.status);
  if (rows.length === 0) return { text: "There are no comments yet.", links: [] };
  const total = rows.reduce((all, row) => all + row.total, 0);
  const lines = [["All comments", total], ...rows.map((row) => [row.status.toLowerCase(), row.total])];
  return { text: `Comments\n${bullets(lines)}`, links: [{ label: "Comments", href: "/admin/comments", note: "Moderate comments" }] };
}

async function inboxStats() {
  const [messages, inquiries] = await Promise.all([getContactMessages(), getAdvertiserInquiries()]);
  const fresh = inquiries.filter((item) => item.status === "NEW").length;
  const lines = [["Contact messages", messages.length], ["Advertiser inquiries", inquiries.length], ["New advertiser inquiries", fresh]];
  return { text: `Inbox\n${bullets(lines)}`, links: [{ label: "Messages", href: "/admin/messages", note: "Read messages" }] };
}

async function topArticles() {
  const list = await queryArticles({ where: eq(articles.status, "PUBLISHED"), orderBy: [desc(articles.viewCount)], limit: LIST_LIMIT });
  if (list.length === 0) return { text: "No published post yet.", links: [] };
  return {
    text: "**Most read posts**",
    links: list.map((article) => ({ label: article.title, href: `/news/${article.slug}`, note: `${article.viewCount} views` })),
  };
}

async function findArticles({ query }) {
  const term = String(query || "").trim().slice(0, 60);
  if (!term) return { text: "Tell me what to look for.", links: [] };
  const pattern = `%${term.replace(/[%_]/g, "")}%`;
  const list = await queryArticles({ where: or(ilike(articles.title, pattern), ilike(articles.metaDescription, pattern)), limit: LIST_LIMIT });
  if (list.length === 0) return { text: `No post matched "${term}".`, links: [] };
  return {
    text: `Posts about "${term}"`,
    links: list.map((article) => ({ label: article.title, href: `/admin/articles/${article.id}`, note: article.status.toLowerCase().replace("_", " ") })),
  };
}

async function subscriptionStats() {
  const [stats, settings, discounts] = await Promise.all([getSubscriptionStats(), getSubscriptionSettings(), getRunningDiscounts()]);
  const lines = [
    ["New subscriptions", settings.enabled ? "open" : "paused"],
    ["Active subscribers", stats.active],
    ["Monthly plan", stats.monthly],
    ["Yearly plan", stats.yearly],
    ["Ending in the next 7 days", stats.ending],
    ["Ended", stats.ended],
    ["Paid invoices", stats.paidCount],
    ["Income this month", formatTaka(stats.revenueThisMonth)],
    ["Income in total", formatTaka(stats.revenueTotal)],
    ["Running discounts", discounts.length ? discounts.map((item) => `${item.title} (${discountLabel(item)})`).join(", ") : "none"],
  ];
  return {
    text: `Reporter subscriptions\n${bullets(lines)}`,
    links: [
      { label: "Subscribers", href: "/admin/subscriptions", note: "Plans and settings" },
      { label: "Subscription payments", href: "/admin/subscription-payments", note: "Invoices" },
    ],
  };
}

async function subscriberList({ query = "", status = "active" } = {}) {
  const term = String(query || "").trim().slice(0, 60);
  const allowed = ["active", "ending", "ended", "all"];
  const list = await getSubscribers({ query: term, status: allowed.includes(status) ? status : "active" });
  if (list.length === 0) return { text: term ? `No subscriber matched "${term}".` : "No subscriber found.", links: [] };
  return {
    text: `**${list.length}** subscribers${term ? ` matching "${term}"` : ""}`,
    links: list.slice(0, LIST_LIMIT).map((item) => ({
      label: item.name,
      href: `/admin/subscriptions/${item.userId}`,
      note: `${planName(item.plan)}, ends ${formatDay(item.endsAt)}`,
    })),
  };
}

async function siteOverview() {
  const [postsResult, queueResult, peopleResult, applicationResult, inboxResult, subscriptionResult] = await Promise.all([
    articleStats(),
    reviewQueue(),
    peopleStats(),
    reporterApplications(),
    inboxStats(),
    subscriptionStats(),
  ]);
  return {
    text: [postsResult.text, queueResult.text, peopleResult.text, applicationResult.text, inboxResult.text, subscriptionResult.text].join("\n\n"),
    links: [...queueResult.links, ...applicationResult.links],
  };
}

const noInput = { type: "object", properties: {} };

export const adminTools = [
  { name: "getSiteOverview", description: "A short overview of the whole site: post counts, review queue, people, reporter applications and inbox.", parameters: noInput, run: siteOverview },
  { name: "getArticleStats", description: "How many posts exist, by status (draft, in review, rejected, scheduled, published), and total views.", parameters: noInput, run: articleStats },
  { name: "getReviewQueue", description: "Posts waiting in the review queue for an editor decision.", parameters: noInput, run: reviewQueue },
  { name: "getPeopleStats", description: "How many users, by role, how many reporters, monetized reporters and regular reporters, and blocked users.", parameters: noInput, run: peopleStats },
  { name: "getReporterApplications", description: "People who applied to become a reporter and are waiting for a decision.", parameters: noInput, run: reporterApplications },
  { name: "getEarningsSummary", description: "Money earned, paid and still due for monetized reporters.", parameters: noInput, run: earningsSummary },
  { name: "getCommentStats", description: "How many comments exist, by status.", parameters: noInput, run: commentStats },
  { name: "getInboxStats", description: "How many contact messages and advertiser inquiries came in.", parameters: noInput, run: inboxStats },
  { name: "getTopArticles", description: "The most read published posts by views.", parameters: noInput, run: topArticles },
  { name: "getSubscriptionStats", description: "Reporter subscription numbers: open or paused, active subscribers by plan, ending soon, ended, paid invoices, income and running discounts.", parameters: noInput, run: subscriptionStats },
  {
    name: "findSubscribers",
    description: "List subscribed reporters with their plan and end date. Can search by name or email and filter by status.",
    parameters: {
      type: "object",
      properties: {
        query: { type: "string", description: "Part of a name or email. Leave empty for everyone." },
        status: { type: "string", enum: ["active", "ending", "ended", "all"], description: "active (default), ending in 7 days, ended, or all" },
      },
    },
    run: subscriberList,
  },
  {
    name: "findArticles",
    description: "Find posts of any status whose title or summary matches a word.",
    parameters: { type: "object", properties: { query: { type: "string", description: "A word or short topic" } }, required: ["query"] },
    run: findArticles,
  },
];

export const adminQuickTools = {
  overview: "getSiteOverview",
  posts: "getArticleStats",
  queue: "getReviewQueue",
  people: "getPeopleStats",
  applications: "getReporterApplications",
  earnings: "getEarningsSummary",
  inbox: "getInboxStats",
  subscriptions: "getSubscriptionStats",
};
