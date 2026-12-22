import SubscriptionPaymentsDesk from "@/components/pages/adminSubscriptions/SubscriptionPaymentsDesk";

export const metadata = {
  title: "Subscription payments",
  robots: { index: false },
};

export default function SubscriptionPaymentsPage({ searchParams }) {
  return <SubscriptionPaymentsDesk searchParams={searchParams} />;
}
