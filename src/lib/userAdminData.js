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

export async function getUserForAdmin(userId) {
  const [row] = await db
    .select({ user: users, roleName: roles.name })
    .from(users)
    .leftJoin(roles, eq(roles.id, users.roleId))
    .where(eq(users.id, userId))
    .limit(1);
  if (!row) return null;

  return { id: row.user.id, name: row.user.name, email: row.user.email, roleId: row.user.roleId, roleName: row.roleName || "Reader", status: row.user.status, createdAt: row.user.createdAt };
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
