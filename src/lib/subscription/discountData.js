import { and, desc, eq, gt, lte } from "drizzle-orm";
import { db } from "@/db";
import { subscriptionDiscounts, users } from "@/db/schema";
import nextId from "@/lib/nextId";
import { discountAppliesTo, discountValue } from "@/lib/subscription/plans";

export function discountState(discount, now = new Date().toISOString()) {
  if (discount.status !== "ACTIVE") return "PAUSED";
  if (discount.startsAt > now) return "UPCOMING";
  if (discount.endsAt <= now) return "ENDED";
  return "RUNNING";
}

export async function getDiscounts() {
  const rows = await db
    .select({ discount: subscriptionDiscounts, createdByName: users.name })
    .from(subscriptionDiscounts)
    .leftJoin(users, eq(users.id, subscriptionDiscounts.createdBy))
    .orderBy(desc(subscriptionDiscounts.createdAt));
  const now = new Date().toISOString();
  return rows.map((row) => ({ ...row.discount, createdByName: row.createdByName || "", state: discountState(row.discount, now) }));
}

export async function getDiscount(id) {
  const [row] = await db.select().from(subscriptionDiscounts).where(eq(subscriptionDiscounts.id, id)).limit(1);
  return row || null;
}

export async function getRunningDiscounts() {
  const now = new Date().toISOString();
  return db
    .select()
    .from(subscriptionDiscounts)
    .where(and(eq(subscriptionDiscounts.status, "ACTIVE"), lte(subscriptionDiscounts.startsAt, now), gt(subscriptionDiscounts.endsAt, now)));
}

export function bestDiscountFor(discounts, plan, price) {
  return discounts
    .filter((discount) => discountAppliesTo(discount, plan))
    .reduce((best, discount) => (discountValue(discount, price) > discountValue(best, price) ? discount : best), null);
}

export async function saveDiscount(id, values, userId) {
  if (id) {
    await db.update(subscriptionDiscounts).set(values).where(eq(subscriptionDiscounts.id, id));
    return id;
  }
  const newId = await nextId(subscriptionDiscounts, "discount");
  await db.insert(subscriptionDiscounts).values({ id: newId, ...values, createdBy: userId, createdAt: new Date().toISOString() });
  return newId;
}

export async function setDiscountStatus(id, status) {
  await db.update(subscriptionDiscounts).set({ status }).where(eq(subscriptionDiscounts.id, id));
}

export async function deleteDiscount(id) {
  await db.delete(subscriptionDiscounts).where(eq(subscriptionDiscounts.id, id));
}
