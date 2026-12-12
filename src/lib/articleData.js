import { and, asc, desc, eq, inArray, ne, sql } from "drizzle-orm";
import { db } from "@/db";
import {
  articleAuthors,
  articles,
  articleTags,
  categories,
  comments,
  reactions,
  reporterProfiles,
  sponsoredContent,
  tags,
  users,
} from "@/db/schema";
import { getCategoryWithChildrenIds, nameToSlug, queryPublished } from "@/lib/articleHelpers";

const REACTION_TYPES = [
  { type: "LIKE", label: "Like" },
  { type: "LOVE", label: "Love" },
  { type: "SAD", label: "Sad" },
  { type: "ANGRY", label: "Angry" },
];

async function getAuthors(articleId) {
  const rows = await db
    .select({ user: users, designation: reporterProfiles.designation })
    .from(articleAuthors)
    .innerJoin(users, eq(users.id, articleAuthors.userId))
    .leftJoin(reporterProfiles, eq(reporterProfiles.userId, users.id))
    .where(eq(articleAuthors.articleId, articleId))
    .orderBy(asc(articleAuthors.position));

  return rows.map(({ user, designation }) => ({
    id: user.id,
    name: user.name,
    slug: nameToSlug(user.name),
    designation: designation || "",
  }));
}

async function getTags(articleId) {
  const rows = await db
    .select({ tag: tags })
    .from(articleTags)
    .innerJoin(tags, eq(tags.id, articleTags.tagId))
    .where(eq(articleTags.articleId, articleId));
  return rows.map((row) => row.tag);
}

export async function getArticleSlugs() {
  return db.select({ slug: articles.slug }).from(articles).where(eq(articles.status, "PUBLISHED"));
}

export async function getArticleBySlug(slug) {
  const [article] = await queryPublished({ where: eq(articles.slug, slug), limit: 1 });
  if (!article) return null;

  let parentCategory = null;
  if (article.category && article.category.parentId) {
    [parentCategory = null] = await db.select().from(categories).where(eq(categories.id, article.category.parentId)).limit(1);
  }

  const [authors, articleTagList, sponsorRows] = await Promise.all([
    getAuthors(article.id),
    getTags(article.id),
    db.select().from(sponsoredContent).where(eq(sponsoredContent.articleId, article.id)).limit(1),
  ]);

  return {
    ...article,
    parentCategory,
    authors,
    tags: articleTagList,
    sponsorName: sponsorRows[0] ? sponsorRows[0].sponsorName : null,
    paragraphs: article.body.split("\n\n"),
  };
}

export async function getReactionCounts(articleId) {
  const rows = await db
    .select({ type: reactions.type, count: sql`count(*)`.mapWith(Number) })
    .from(reactions)
    .where(eq(reactions.articleId, articleId))
    .groupBy(reactions.type);

  return REACTION_TYPES.map((item) => ({
    ...item,
    count: (rows.find((row) => row.type === item.type) || { count: 0 }).count,
  }));
}

export async function getComments(articleId) {
  const rows = await db
    .select({ comment: comments, userName: users.name })
    .from(comments)
    .leftJoin(users, eq(users.id, comments.userId))
    .where(and(eq(comments.articleId, articleId), eq(comments.status, "APPROVED")))
    .orderBy(asc(comments.createdAt));

  const approved = rows.map(({ comment, userName }) => ({ ...comment, userName: userName || "Reader" }));
  const threads = approved
    .filter((comment) => comment.parentId === null)
    .map((comment) => ({ ...comment, replies: approved.filter((reply) => reply.parentId === comment.id) }));

  return { total: approved.length, threads };
}

export async function getRelatedNews(article, limit = 4) {
  const tagIds = article.tags.map((tag) => tag.id);
  const mainCategoryId = article.parentCategory ? article.parentCategory.id : article.category.id;
  const categoryIds = await getCategoryWithChildrenIds(mainCategoryId);

  const others = await queryPublished({ where: ne(articles.id, article.id) });

  const tagLinks =
    tagIds.length > 0
      ? await db.select().from(articleTags).where(inArray(articleTags.tagId, tagIds))
      : [];

  const related = others
    .map((item) => {
      const sharedTags = tagLinks.filter((link) => link.articleId === item.id).length;
      const sameCategory = categoryIds.includes(item.categoryId) ? 1 : 0;
      return { item, score: sharedTags * 2 + sameCategory * 10 };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || new Date(b.item.publishedAt) - new Date(a.item.publishedAt))
    .map((entry) => entry.item);

  const latest = others.filter((item) => !related.includes(item));

  return [...related, ...latest].slice(0, limit);
}

export async function getLatestNews(excludeId, limit = 5) {
  return queryPublished({ where: ne(articles.id, excludeId), limit });
}

export async function getMostRead(excludeId, limit = 5) {
  return queryPublished({ where: ne(articles.id, excludeId), orderBy: [desc(articles.viewCount)], limit });
}

export async function getArticleTextForSummary(articleId) {
  const [article] = await queryPublished({ where: eq(articles.id, articleId), limit: 1 });
  if (!article) return null;

  const paragraphs = article.body.split("\n\n");
  return {
    title: article.title,
    text: article.isMembersOnly ? paragraphs[0] : article.body,
    cacheKey: `${article.id}:${article.updatedAt}`,
  };
}
