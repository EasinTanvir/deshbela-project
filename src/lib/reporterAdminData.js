import { and, asc, count, eq, isNull } from "drizzle-orm";
import { db } from "@/db";
import { articleAuthors, articles, reporterProfiles, users } from "@/db/schema";
import nextId from "@/lib/nextId";

export async function getReporterProfiles() {
  const rows = await db
    .select({ profile: reporterProfiles, user: users, published: count(articles.id) })
    .from(reporterProfiles)
    .leftJoin(users, eq(users.id, reporterProfiles.userId))
    .leftJoin(articleAuthors, eq(articleAuthors.userId, reporterProfiles.userId))
    .leftJoin(articles, and(eq(articles.id, articleAuthors.articleId), eq(articles.status, "PUBLISHED")))
    .groupBy(reporterProfiles.id, users.id)
    .orderBy(asc(users.name));

  return rows.map(({ profile, user, published }) => ({
    ...profile,
    name: user ? user.name : "Unknown",
    email: user ? user.email : "",
    isStillReporter: Boolean(user && user.roleId === "role-reporter"),
    publishedCount: published,
  }));
}

export async function getReportersWithoutProfile() {
  const rows = await db
    .select({ id: users.id, name: users.name })
    .from(users)
    .leftJoin(reporterProfiles, eq(reporterProfiles.userId, users.id))
    .where(and(eq(users.roleId, "role-reporter"), isNull(reporterProfiles.id)))
    .orderBy(asc(users.name));
  return rows;
}

export async function getProfileForAdmin(profileId) {
  const [row] = await db
    .select({ profile: reporterProfiles, name: users.name })
    .from(reporterProfiles)
    .leftJoin(users, eq(users.id, reporterProfiles.userId))
    .where(eq(reporterProfiles.id, profileId))
    .limit(1);
  if (!row) return null;

  return { ...row.profile, name: row.name || "Unknown" };
}

export async function saveReporterProfile({ id, userId, designation, bio, payAmount, payViews }) {
  if (id) {
    await db.update(reporterProfiles).set({ designation, bio, payAmount, payViews }).where(eq(reporterProfiles.id, id));
    return;
  }

  await db.insert(reporterProfiles).values({
    id: await nextId(reporterProfiles, "rep"),
    userId,
    designation,
    bio,
    photoUrl: null,
    payAmount,
    payViews,
  });
}
