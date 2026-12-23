import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { memberships, membershipPlans, payments } from "@/db/schema";
import nextId from "@/lib/nextId";

const PAYMENT_STATUSES = ["success", "failed", "cancelled"];

function withMonthlyPrice(plan) {
  const months = Math.round(plan.durationDays / 30);
  return { ...plan, months, pricePerMonth: Math.round(plan.price / months) };
}

export async function getMembershipPlans() {
  const plans = await db.select().from(membershipPlans).orderBy(membershipPlans.durationDays);
  return plans.map(withMonthlyPrice);
}

export async function getBestValuePlanId() {
  const plans = await getMembershipPlans();
  const cheapest = plans.reduce((best, plan) => (plan.pricePerMonth < best.pricePerMonth ? plan : best));
  return cheapest.id;
}

export async function readPaymentResult(searchParams) {
  const params = await searchParams;
  const status = typeof params.status === "string" ? params.status : "";
  const planId = typeof params.plan === "string" ? params.plan : "";

  const [plan] = planId ? await db.select().from(membershipPlans).where(eq(membershipPlans.id, planId)).limit(1) : [];

  return {
    status: PAYMENT_STATUSES.includes(status) ? status : "unknown",
    plan: plan ? withMonthlyPrice(plan) : null,
  };
}

export async function getPlan(planId) {
  const [plan] = await db.select().from(membershipPlans).where(eq(membershipPlans.id, planId)).limit(1);
  return plan || null;
}

export async function createMembership(userId, plan) {
  const start = new Date();
  const end = new Date(start.getTime() + plan.durationDays * 24 * 60 * 60 * 1000);
  const membershipId = await nextId(memberships, "membership");

  await db
    .update(memberships)
    .set({ status: "EXPIRED" })
    .where(and(eq(memberships.userId, userId), eq(memberships.status, "ACTIVE")));

  await db.insert(memberships).values({
    id: membershipId,
    userId,
    planId: plan.id,
    status: "ACTIVE",
    startDate: start.toISOString().slice(0, 10),
    endDate: end.toISOString().slice(0, 10),
  });

  await db.insert(payments).values({
    id: await nextId(payments, "pay"),
    membershipId,
    amount: plan.price,
    gatewayRef: `SANDBOX-${Date.now().toString(36).toUpperCase()}`,
    status: "SUCCESS",
    paidAt: start.toISOString(),
  });
}
