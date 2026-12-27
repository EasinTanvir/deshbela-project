import { and, asc, eq, gte, inArray, lte, sql } from "drizzle-orm";
import { db } from "@/db";
import { articleAuthors, articles, articleTags, tags, users } from "@/db/schema";
import { getCategoryWithChildrenIds, queryPublished } from "@/lib/articleHelpers";
import { getAllCategories } from "@/lib/siteData";
import { subscriberFirst } from "@/algorithm/subscriberRanking";

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function firstValue(value) {
  const text = Array.isArray(value) ? value[0] : value;
  return typeof text === "string" ? text.trim() : "";
}

export function readSearchFilters(searchParams) {
  const from = firstValue(searchParams.from);
  const to = firstValue(searchParams.to);

  return {
    q: firstValue(searchParams.q),
    category: firstValue(searchParams.category),
    author: firstValue(searchParams.author),
    from: DATE_PATTERN.test(from) ? from : "",
    to: DATE_PATTERN.test(to) ? to : "",
  };
}

export function hasSearchFilters(filters) {
  return Object.values(filters).some((value) => value !== "");
}

export async function getSearchOptions() {
  const [allCategories, authorRows] = await Promise.all([
    getAllCategories(),
    db
      .selectDistinct({ id: users.id, name: users.name })
      .from(articleAuthors)
      .innerJoin(users, eq(users.id, articleAuthors.userId))
      .orderBy(asc(users.name)),
  ]);
  const mainCategories = allCategories.filter((category) => category.parentId === null);

  const categoryOptions = mainCategories.flatMap((main) => [
    { value: main.slug, label: main.name },
    ...allCategories
      .filter((category) => category.parentId === main.id)
      .map((sub) => ({ value: sub.slug, label: `${main.name} / ${sub.name}` })),
  ]);

  const authorOptions = authorRows.map((user) => ({ value: user.id, label: user.name }));

  return { categoryOptions, authorOptions };
}

const searchableText = sql`concat_ws(' ', ${articles.title}, ${articles.metaDescription}, ${articles.body}, (select string_agg(${tags.name}, ' ') from ${articleTags} inner join ${tags} on ${tags.id} = ${articleTags.tagId} where ${articleTags.articleId} = ${articles.id}))`;

function dhakaDay() {
  return sql`((${articles.publishedAt} at time zone 'Asia/Dhaka')::date)`;
}

export async function searchNews(filters, limit) {
  const conditions = [];

  filters.q
    .split(/\s+/)
    .filter(Boolean)
    .forEach((word) => {
      const pattern = `\\m${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`;
      conditions.push(sql`${searchableText} ~* ${pattern}`);
    });

  if (filters.from) conditions.push(gte(dhakaDay(), filters.from));
  if (filters.to) conditions.push(lte(dhakaDay(), filters.to));

  if (filters.category) {
    const category = (await getAllCategories()).find((item) => item.slug === filters.category);
    if (category) conditions.push(inArray(articles.categoryId, await getCategoryWithChildrenIds(category.id)));
  }

  if (filters.author) {
    const links = await db
      .select({ articleId: articleAuthors.articleId })
      .from(articleAuthors)
      .where(eq(articleAuthors.userId, filters.author));
    if (links.length === 0) return [];
    conditions.push(inArray(articles.id, links.map((link) => link.articleId)));
  }

  return queryPublished({ where: conditions.length > 0 ? and(...conditions) : undefined, orderBy: subscriberFirst, limit });
}

export async function quickSearch(text) {
  const q = text.trim().slice(0, 80);
  if (q.length < 2) return [];

  const results = await searchNews({ q, category: "", author: "", from: "", to: "" }, 6);
  return results.map((article) => ({
    id: article.id,
    title: article.title,
    slug: article.slug,
    category: article.category?.name ?? "",
  }));
}
