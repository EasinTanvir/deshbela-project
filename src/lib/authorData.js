import { asc, eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import { articleAuthors, articles, reporterProfiles, users } from "@/db/schema";
import { nameToSlug, queryPublished } from "@/lib/articleHelpers";

async function getAuthors() {
  const rows = await db
    .select({ user: users, profile: reporterProfiles })
    .from(reporterProfiles)
    .innerJoin(users, eq(users.id, reporterProfiles.userId))
    .orderBy(asc(users.name));

  return rows.map(({ user, profile }) => ({
    id: user.id,
    name: user.name,
    slug: nameToSlug(user.name),
    designation: profile.designation,
    bio: profile.bio,
    photoUrl: profile.photoUrl,
  }));
}

export async function getAuthorSlugs() {
  return (await getAuthors()).map((author) => ({ slug: author.slug }));
}

export async function getAuthorBySlug(slug) {
  return (await getAuthors()).find((author) => author.slug === slug) || null;
}

export async function getAuthorNews(userId) {
  const links = await db
    .select({ articleId: articleAuthors.articleId })
    .from(articleAuthors)
    .where(eq(articleAuthors.userId, userId));
  if (links.length === 0) return [];

  return queryPublished({ where: inArray(articles.id, links.map((link) => link.articleId)) });
}

export async function getAllAuthors() {
  return getAuthors();
}

export async function getOtherAuthors(userId) {
  return (await getAuthors()).filter((author) => author.id !== userId);
}
