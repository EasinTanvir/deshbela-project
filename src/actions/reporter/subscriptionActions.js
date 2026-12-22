"use server";

import { revalidatePath } from "next/cache";
import { getLatestApplication } from "@/lib/applicationData";
import { getCurrentUser } from "@/lib/currentUser";
import { formatDay } from "@/lib/formatDate";
import { getSiteUrl } from "@/lib/siteUrl";
import { isReporter } from "@/lib/subscription/access";
import { PLAN_IDS, planName, RENEW_WINDOW_DAYS } from "@/lib/subscription/plans";
import { isGatewayReady, startGatewayPayment } from "@/lib/subscription/sslcommerz";
import { canPayNow, closePayment, createPendingPayment, getOffers, getSubscription, setAutoRenew } from "@/lib/subscription/subscriptionData";
import { getSubscriptionSettings } from "@/lib/subscription/subscriptionSettings";

const FALLBACK_PHONE = "01700000000";

export async function startSubscription(formData) {
  const user = await getCurrentUser();
  if (!isReporter(user)) return { status: "error", message: "Only reporters can buy a subscription." };

  const plan = String(formData.get("plan") || "");
  if (!PLAN_IDS.includes(plan)) return { status: "error", message: "Please choose a plan." };

  const [settings, subscription] = await Promise.all([getSubscriptionSettings(), getSubscription(user.id)]);
  const isRenewal = Boolean(subscription && subscription.isActive);

  if (!settings.enabled && !isRenewal) return { status: "error", message: "New subscriptions are paused for now. Please try again later." };
  if (!canPayNow(subscription)) {
    return {
      status: "error",
      message: `Your plan is active until ${formatDay(subscription.endsAt)}. You can renew in the last ${RENEW_WINDOW_DAYS} days.`,
    };
  }
  if (!isGatewayReady()) return { status: "error", message: "Online payment is not set up yet. Please contact the editor." };

  const offer = (await getOffers(settings)).find((item) => item.plan === plan);
  const payment = await createPendingPayment(user.id, offer);
  const [siteUrl, application] = await Promise.all([getSiteUrl(), getLatestApplication(user.id)]);
  const callback = `${siteUrl}/api/subscription/payment`;

  const gateway = await startGatewayPayment({
    payment,
    customer: { name: user.name, email: user.email, phone: application ? application.phone : FALLBACK_PHONE },
    productName: `Deshbela reporter subscription (${planName(plan)})`,
    urls: { success: `${callback}/success`, fail: `${callback}/fail`, cancel: `${callback}/cancel`, ipn: `${callback}/ipn` },
  });

  if (!gateway.ok) {
    await closePayment(payment, "FAILED", gateway.reason);
    return { status: "error", message: gateway.reason };
  }

  return { status: "success", message: "Taking you to the payment page...", redirectTo: gateway.url };
}

export async function changeAutoRenew(formData) {
  const user = await getCurrentUser();
  if (!isReporter(user)) return { status: "error", message: "Please log in again as a reporter." };

  const subscription = await getSubscription(user.id);
  if (!subscription || !subscription.isActive) return { status: "error", message: "You do not have an active subscription." };

  const autoRenew = formData.get("autoRenew") === "on";
  await setAutoRenew(user.id, autoRenew);
  revalidatePath("/reporter/subscription");

  return {
    status: "success",
    message: autoRenew ? "Auto renew is on. We will remind you to renew before your plan ends." : "Auto renew is off. Your plan ends after this cycle.",
  };
}
