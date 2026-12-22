import SubscriptionPlans from "@/components/pages/subscriptionPlans/SubscriptionPlans";

export const metadata = {
  title: "Reporter subscription",
  description: "Monthly and yearly plans for DESHBELA reporters: AI writing tools, a personal assistant and the top of the news feed.",
  alternates: { canonical: "/reporter-subscription" },
};

export default function ReporterSubscriptionPage() {
  return <SubscriptionPlans />;
}
