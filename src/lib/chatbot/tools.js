import { ilike, isNull, or } from "drizzle-orm";
import { db } from "@/db";
import { articles, categories } from "@/db/schema";
import { getPublishedInCategory, queryPublished } from "@/lib/articleHelpers";
import { getBreakingNews } from "@/lib/homeData";
import formatDate from "@/lib/formatDate";

const RESULT_LIMIT = 5;

function articleLink(article) {
  return {
    label: article.title,
    href: `/news/${article.slug}`,
    note: [article.category?.name, formatDate(article.publishedAt)].filter(Boolean).join(" · "),
  };
}

function newsResult(heading, list, emptyText) {
  if (list.length === 0) return { text: emptyText, links: [] };
  return { text: `**${heading}**`, links: list.map(articleLink) };
}

async function findCategory(name) {
  const wanted = String(name || "").trim().toLowerCase();
  if (!wanted) return null;
  const all = await db.select().from(categories);
  return (
    all.find((category) => category.slug.toLowerCase() === wanted || category.name.toLowerCase() === wanted) ||
    all.find((category) => category.name.toLowerCase().includes(wanted) || wanted.includes(category.name.toLowerCase())) ||
    null
  );
}

export const chatTools = [
  {
    name: "getCategoryNews",
    description: "Get the latest published news of one section, such as sports, politics, national, international, economy, technology or entertainment.",
    parameters: {
      type: "object",
      properties: { category: { type: "string", description: "Section name, for example Sports" } },
      required: ["category"],
    },
    async run({ category: name }) {
      const category = await findCategory(name);
      if (!category) {
        const mains = await db.select().from(categories).where(isNull(categories.parentId));
        const names = mains.map((item) => item.name).join(", ");
        return { text: `There is no section called "${name}". Sections on Deshbela: ${names}.`, links: [] };
      }
      const list = await getPublishedInCategory(category.id, { limit: RESULT_LIMIT });
      const result = newsResult(`Latest ${category.name} news`, list, `There is no ${category.name} news yet.`);
      result.links.push({ label: `All ${category.name} news`, href: `/category/${category.slug}`, note: "Section page" });
      return result;
    },
  },
  {
    name: "getBreakingNews",
    description: "Get the breaking news of Deshbela right now.",
    parameters: { type: "object", properties: {} },
    async run() {
      const list = await getBreakingNews(RESULT_LIMIT);
      return newsResult("Breaking news", list, "There is no breaking news right now.");
    },
  },
  {
    name: "getLatestNews",
    description: "Get the newest published stories across all sections.",
    parameters: { type: "object", properties: {} },
    async run() {
      const list = await queryPublished({ limit: RESULT_LIMIT });
      return newsResult("Latest news", list, "There are no stories yet.");
    },
  },
  {
    name: "searchNews",
    description: "Find published stories whose title or summary matches a word or topic.",
    parameters: {
      type: "object",
      properties: { query: { type: "string", description: "A word or short topic to look for" } },
      required: ["query"],
    },
    async run({ query }) {
      const term = String(query || "").trim().slice(0, 60);
      if (!term) return { text: "Tell me what to look for.", links: [] };
      const pattern = `%${term.replace(/[%_]/g, "")}%`;
      const list = await queryPublished({
        where: or(ilike(articles.title, pattern), ilike(articles.metaDescription, pattern)),
        limit: RESULT_LIMIT,
      });
      return newsResult(`Stories about "${term}"`, list, `No story matched "${term}".`);
    },
  },
  {
    name: "howToBecomeReporter",
    description: "Explain how a person can become a reporter of Deshbela and give the application page link.",
    parameters: { type: "object", properties: {} },
    async run() {
      return {
        text: "Anyone with a Deshbela account can apply:\n- Fill in the **application form** with your details\n- Add a short note about your work\n- The editors review it and tell you the result",
        links: [{ label: "Apply to become a reporter", href: "/become-a-reporter", note: "Application form" }],
      };
    },
  },
];

export function findTool(name) {
  return chatTools.find((tool) => tool.name === name);
}

export async function runTool(name, args = {}) {
  const tool = findTool(name);
  if (!tool) return { text: "I cannot do that.", links: [] };
  return tool.run(args || {});
}
