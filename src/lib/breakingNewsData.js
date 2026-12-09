import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { articles } from "@/db/schema";
import { queryArticles, queryPublished } from "@/lib/articleHelpers";

async function breakingInOrder() {
  return db.select().from(articles).where(eq(articles.isBreaking, true)).orderBy(asc(articles.breakingPriority));
}

async function renumber(ids) {
  for (const [index, id] of ids.entries()) {
    await db.update(articles).set({ breakingPriority: index + 1 }).where(eq(articles.id, id));
  }
}

export async function getBreakingNews() {
  return queryArticles({ where: eq(articles.isBreaking, true), orderBy: [asc(articles.breakingPriority)] });
}

export async function getBreakingCandidates() {
  const rows = await queryPublished({ where: eq(articles.isBreaking, false), limit: 20 });
  return rows.map((article) => ({ id: article.id, title: article.title }));
}

export async function moveBreakingNews(articleId, direction) {
  const ids = (await breakingInOrder()).map((article) => article.id);
  const index = ids.indexOf(articleId);
  const target = direction === "up" ? index - 1 : index + 1;
  if (index === -1 || target < 0 || target >= ids.length) return;

  [ids[index], ids[target]] = [ids[target], ids[index]];
  await renumber(ids);
}

export async function addBreakingNews(articleId) {
  const [article] = await queryPublished({ where: eq(articles.id, articleId), limit: 1 });
  if (!article || article.isBreaking) return;

  const ids = (await breakingInOrder()).map((item) => item.id);
  await db.update(articles).set({ isBreaking: true }).where(eq(articles.id, articleId));
  await renumber([...ids, articleId]);
}

export async function removeBreakingNews(articleId) {
  const [article] = await db.select().from(articles).where(eq(articles.id, articleId)).limit(1);
  if (!article || !article.isBreaking) return;

  await db.update(articles).set({ isBreaking: false, breakingPriority: 0 }).where(eq(articles.id, articleId));
  await renumber((await breakingInOrder()).map((item) => item.id));
}
