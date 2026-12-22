import { and, desc, eq, gt, ilike, lte, or } from "drizzle-orm";
import { cache } from "react";
import { db } from "@/db";
import { reporterProfiles, reporterSubscriptions, subscriptionPayments, users } from "@/db/schema";
import nextId from "@/lib/nextId";
import { bestDiscountFor, getRunningDiscounts } from "@/lib/subscription/discountData";
import { addCycle, daysBetween, discountLabel, planPrices, priceWithDiscount, RENEW_WINDOW_DAYS } from "@/lib/subscription/plans";

const DAY = 24 * 60 * 60 * 1000;

function describe(subscription, now = new Date().toISOString()) {
  const isActive = subscription.endsAt > now;
  return { ...subscription, isActive, daysLeft: isActive ? daysBetween(now, subscription.endsAt) : 0 };
}

export async function getSubscription(userId) {
  const [row] = await db.select().from(reporterSubscriptions).where(eq(reporterSubscriptions.userId, userId)).limit(1);
  return row ? describe(row) : null;
}

export const isSubscribed = cache(async (userId) => {
  const subscription = await getSubscription(userId);
  return Boolean(subscription && subscription.isActive);
});

export const getActiveSubscriberIds = cache(async () => {
  const rows = await db
    .select({ userId: reporterSubscriptions.userId })
    .from(reporterSubscriptions)
    .where(gt(reporterSubscriptions.endsAt, new Date().toISOString()));
  return new Set(rows.map((row) => row.userId));
});

export function canPayNow(subscription) {
  if (!subscription || !subscription.isActive) return true;
  return subscription.daysLeft <= RENEW_WINDOW_DAYS;
}

export async function getOffers(settings) {
  const prices = planPrices(settings);
  const running = await getRunningDiscounts();

  return Object.values(prices).map((item) => {
    const discount = bestDiscountFor(running, item.plan, item.price);
    return {
      ...item,
      ...priceWithDiscount(item.price, discount),
      discount: discount ? { id: discount.id, title: discount.title, label: discountLabel(discount), endsAt: discount.endsAt } : null,
    };
  });
}

function makeTranId() {
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `DB${Date.now().toString(36).toUpperCase()}${random}`;
}

export async function createPendingPayment(userId, offer) {
  const payment = {
    id: await nextId(subscriptionPayments, "subpay"),
    userId,
    plan: offer.plan,
    tranId: makeTranId(),
    listPrice: offer.listPrice,
    discountAmount: offer.discountAmount,
    amount: offer.amount,
    discountId: offer.discount ? offer.discount.id : null,
    discountLabel: offer.discount ? `${offer.discount.title} (${offer.discount.label})` : "",
    status: "PENDING",
    createdAt: new Date().toISOString(),
  };
  await db.insert(subscriptionPayments).values(payment);
  return payment;
}

export async function getPaymentByTranId(tranId) {
  const [row] = await db.select().from(subscriptionPayments).where(eq(subscriptionPayments.tranId, tranId)).limit(1);
  return row || null;
}

export async function completePayment(payment, gateway) {
  const now = new Date().toISOString();
  const current = await getSubscription(payment.userId);
  const periodStart = current && current.isActive ? current.endsAt : now;
  const periodEnd = addCycle(periodStart, payment.plan);

  const [updated] = await db
    .update(subscriptionPayments)
    .set({ status: "PAID", paidAt: now, periodStart, periodEnd, valId: gateway.valId, bankTranId: gateway.bankTranId, cardType: gateway.cardType })
    .where(and(eq(subscriptionPayments.id, payment.id), eq(subscriptionPayments.status, "PENDING")))
    .returning();
  if (!updated) return false;

  if (current) {
    await db
      .update(reporterSubscriptions)
      .set({ plan: payment.plan, startsAt: current.isActive ? current.startsAt : periodStart, endsAt: periodEnd, updatedAt: now })
      .where(eq(reporterSubscriptions.id, current.id));
  } else {
    await db.insert(reporterSubscriptions).values({
      id: await nextId(reporterSubscriptions, "sub"),
      userId: payment.userId,
      plan: payment.plan,
      startsAt: periodStart,
      endsAt: periodEnd,
      autoRenew: false,
      createdAt: now,
      updatedAt: now,
    });
  }
  return true;
}

export async function closePayment(payment, status, reason = "") {
  await db
    .update(subscriptionPayments)
    .set({ status, failReason: reason.slice(0, 200) })
    .where(and(eq(subscriptionPayments.id, payment.id), eq(subscriptionPayments.status, "PENDING")));
}

export async function setAutoRenew(userId, autoRenew) {
  await db
    .update(reporterSubscriptions)
    .set({ autoRenew, updatedAt: new Date().toISOString() })
    .where(eq(reporterSubscriptions.userId, userId));
}

export async function getPaymentsFor(userId) {
  return db.select().from(subscriptionPayments).where(eq(subscriptionPayments.userId, userId)).orderBy(desc(subscriptionPayments.createdAt));
}

export async function getPaymentWithUser(paymentId) {
  const [row] = await db
    .select({ payment: subscriptionPayments, name: users.name, email: users.email })
    .from(subscriptionPayments)
    .innerJoin(users, eq(users.id, subscriptionPayments.userId))
    .where(eq(subscriptionPayments.id, paymentId))
    .limit(1);
  return row ? { ...row.payment, name: row.name, email: row.email } : null;
}

function searchUsers(query) {
  const term = (query || "").trim().replace(/[%_]/g, "");
  if (!term) return undefined;
  return or(ilike(users.name, `%${term}%`), ilike(users.email, `%${term}%`));
}

export async function getSubscribers({ query = "", status = "active" } = {}) {
  const now = new Date().toISOString();
  const soon = new Date(Date.now() + RENEW_WINDOW_DAYS * DAY).toISOString();
  const byStatus = {
    active: gt(reporterSubscriptions.endsAt, now),
    ending: and(gt(reporterSubscriptions.endsAt, now), lte(reporterSubscriptions.endsAt, soon)),
    ended: lte(reporterSubscriptions.endsAt, now),
    all: undefined,
  };

  const [rows, paid] = await Promise.all([
    db
      .select({ subscription: reporterSubscriptions, name: users.name, email: users.email, photoUrl: reporterProfiles.photoUrl })
      .from(reporterSubscriptions)
      .innerJoin(users, eq(users.id, reporterSubscriptions.userId))
      .leftJoin(reporterProfiles, eq(reporterProfiles.userId, users.id))
      .where(and(byStatus[status] ?? byStatus.active, searchUsers(query)))
      .orderBy(reporterSubscriptions.endsAt),
    db.select({ userId: subscriptionPayments.userId, amount: subscriptionPayments.amount }).from(subscriptionPayments).where(eq(subscriptionPayments.status, "PAID")),
  ]);

  const totals = new Map();
  paid.forEach((row) => totals.set(row.userId, (totals.get(row.userId) || 0) + row.amount));

  return rows.map((row) => ({
    ...describe(row.subscription, now),
    name: row.name,
    email: row.email,
    photoUrl: row.photoUrl,
    totalPaid: totals.get(row.subscription.userId) || 0,
  }));
}

export async function getSubscriberDetail(userId) {
  const [person] = await db
    .select({ id: users.id, name: users.name, email: users.email, roleId: users.roleId, photoUrl: reporterProfiles.photoUrl, designation: reporterProfiles.designation, payAmount: reporterProfiles.payAmount })
    .from(users)
    .leftJoin(reporterProfiles, eq(reporterProfiles.userId, users.id))
    .where(eq(users.id, userId))
    .limit(1);
  if (!person) return null;

  const [subscription, payments] = await Promise.all([getSubscription(userId), getPaymentsFor(userId)]);
  return { person, subscription, payments };
}

export async function getSubscriptionStats() {
  const now = new Date();
  const nowIso = now.toISOString();
  const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)).toISOString();
  const soon = new Date(now.getTime() + RENEW_WINDOW_DAYS * DAY).toISOString();

  const [subscriptions, paid] = await Promise.all([
    db.select().from(reporterSubscriptions),
    db.select({ amount: subscriptionPayments.amount, paidAt: subscriptionPayments.paidAt }).from(subscriptionPayments).where(eq(subscriptionPayments.status, "PAID")),
  ]);
  const active = subscriptions.filter((item) => item.endsAt > nowIso);

  return {
    active: active.length,
    monthly: active.filter((item) => item.plan === "MONTHLY").length,
    yearly: active.filter((item) => item.plan === "YEARLY").length,
    ending: active.filter((item) => item.endsAt <= soon).length,
    autoRenew: active.filter((item) => item.autoRenew).length,
    ended: subscriptions.length - active.length,
    revenueThisMonth: paid.filter((item) => item.paidAt >= monthStart).reduce((total, item) => total + item.amount, 0),
    revenueTotal: paid.reduce((total, item) => total + item.amount, 0),
  };
}

export async function getAllPayments({ query = "", status = "all" } = {}) {
  const term = (query || "").trim().replace(/[%_]/g, "");
  const search = term ? or(searchUsers(term), ilike(subscriptionPayments.tranId, `%${term}%`)) : undefined;
  const byStatus = status === "all" ? undefined : eq(subscriptionPayments.status, status.toUpperCase());

  const rows = await db
    .select({ payment: subscriptionPayments, name: users.name, email: users.email })
    .from(subscriptionPayments)
    .innerJoin(users, eq(users.id, subscriptionPayments.userId))
    .where(and(byStatus, search))
    .orderBy(desc(subscriptionPayments.createdAt))
    .limit(200);

  return rows.map((row) => ({ ...row.payment, name: row.name, email: row.email }));
}
