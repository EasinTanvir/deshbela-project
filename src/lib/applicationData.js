import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { reporterApplications, reporterProfiles, users } from "@/db/schema";
import { deleteImage } from "@/lib/imageStorage";
import nextId from "@/lib/nextId";

export async function getLatestApplication(userId) {
  const [row] = await db
    .select()
    .from(reporterApplications)
    .where(eq(reporterApplications.userId, userId))
    .orderBy(desc(reporterApplications.createdAt))
    .limit(1);
  return row || null;
}

export async function createApplication(userId, { phone, topics, bio, cvLink, sampleLink, photoUrl }) {
  await db.insert(reporterApplications).values({
    id: await nextId(reporterApplications, "app"),
    userId,
    phone,
    topics,
    bio,
    cvLink,
    sampleLink,
    photoUrl,
    status: "PENDING",
    createdAt: new Date().toISOString(),
  });
}

export async function getApplications() {
  const rows = await db
    .select({ application: reporterApplications, name: users.name, email: users.email })
    .from(reporterApplications)
    .leftJoin(users, eq(users.id, reporterApplications.userId))
    .orderBy(desc(reporterApplications.createdAt));

  return rows.map(({ application, name, email }) => ({
    ...application,
    name: name || "Unknown",
    email: email || "",
  }));
}

export async function getApplicationById(id) {
  const [row] = await db.select().from(reporterApplications).where(eq(reporterApplications.id, id)).limit(1);
  return row || null;
}

export async function approveApplication(application, reviewerId) {
  await db
    .update(users)
    .set({ roleId: "role-reporter", twoFactorEnabled: true })
    .where(eq(users.id, application.userId));

  const [profile] = await db
    .select({ id: reporterProfiles.id })
    .from(reporterProfiles)
    .where(eq(reporterProfiles.userId, application.userId))
    .limit(1);

  if (!profile) {
    await db.insert(reporterProfiles).values({
      id: await nextId(reporterProfiles, "rep"),
      userId: application.userId,
      designation: "Reporter",
      bio: application.bio,
      photoUrl: application.photoUrl,
      payAmount: 0,
      payViews: 1000,
    });
  }

  await db
    .update(reporterApplications)
    .set({ status: "APPROVED", reviewedBy: reviewerId, reviewedAt: new Date().toISOString() })
    .where(eq(reporterApplications.id, application.id));
}

export async function rejectApplication(application, reviewerId, note) {
  await db
    .update(reporterApplications)
    .set({ status: "REJECTED", reviewNote: note, reviewedBy: reviewerId, reviewedAt: new Date().toISOString() })
    .where(eq(reporterApplications.id, application.id));
  if (application.photoUrl) await deleteImage(application.photoUrl);
}
