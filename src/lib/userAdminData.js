import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { roles, users } from "@/db/schema";

const STAFF_ROLE_IDS = ["role-reporter", "role-editor", "role-admin"];

export async function getRoles() {
  return db.select({ id: roles.id, name: roles.name }).from(roles).orderBy(roles.id);
}

export async function getUsersForAdmin() {
  const rows = await db
    .select({ user: users, roleName: roles.name })
    .from(users)
    .leftJoin(roles, eq(roles.id, users.roleId))
    .orderBy(asc(users.name));

  return rows.map(({ user, roleName }) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    roleId: user.roleId,
    roleName: roleName || "Reader",
    status: user.status,
    createdAt: user.createdAt,
  }));
}

export async function isRole(roleId) {
  const [role] = await db.select({ id: roles.id }).from(roles).where(eq(roles.id, roleId)).limit(1);
  return Boolean(role);
}

export async function updateUserAccess(userId, { roleId, status }) {
  const updated = await db
    .update(users)
    .set({ roleId, status, twoFactorEnabled: STAFF_ROLE_IDS.includes(roleId) })
    .where(eq(users.id, userId))
    .returning({ id: users.id });
  return updated.length > 0;
}
