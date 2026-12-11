import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { roles, users } from "@/db/schema";

async function findUser(condition) {
  const [row] = await db
    .select({ user: users, roleName: roles.name })
    .from(users)
    .leftJoin(roles, eq(roles.id, users.roleId))
    .where(condition)
    .limit(1);

  return row ? { ...row.user, roleName: row.roleName || "Reader" } : null;
}

export async function findUserByEmail(email) {
  return findUser(eq(sql`lower(${users.email})`, email.toLowerCase()));
}

export async function findUserById(id) {
  return findUser(eq(users.id, id));
}

export async function isEmailTaken(email) {
  const [row] = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(sql`lower(${users.email})`, email.toLowerCase()))
    .limit(1);
  return Boolean(row);
}

export async function createUser({ name, email, passwordHash, roleId = "role-reader" }) {
  const id = `user-${Date.now().toString(36)}`;
  await db.insert(users).values({
    id,
    roleId,
    name,
    email: email.toLowerCase(),
    passwordHash,
    twoFactorEnabled: roleId !== "role-reader",
    status: "ACTIVE",
    createdAt: new Date().toISOString(),
  });
  return id;
}

export async function updateUserProfile(userId, { name, email }) {
  await db.update(users).set({ name, email: email.toLowerCase() }).where(eq(users.id, userId));
}

export async function updateUserPassword(userId, passwordHash) {
  await db.update(users).set({ passwordHash }).where(eq(users.id, userId));
}
