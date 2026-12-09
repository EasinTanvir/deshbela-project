import { eq } from "drizzle-orm";
import { db } from "@/db";
import { membershipPlans } from "@/db/schema";

const PAYMENT_STATUSES = ["success", "failed", "cancelled"];

function withMonthlyPrice(plan) {
  const months = Math.round(plan.durationDays / 30);
  return { ...plan, months, pricePerMonth: Math.round(plan.price / months) };
}

export async function getMembershipPlans() {
  const plans = await db.select().from(membershipPlans).orderBy(membershipPlans.id);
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
