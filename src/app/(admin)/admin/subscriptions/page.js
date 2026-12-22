import SubscriptionsDesk from "@/components/pages/adminSubscriptions/SubscriptionsDesk";

export const metadata = {
  title: "Subscribers",
  robots: { index: false },
};

export default function SubscriptionsPage({ searchParams }) {
  return <SubscriptionsDesk searchParams={searchParams} />;
}
