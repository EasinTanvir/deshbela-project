import SubscriberDetail from "@/components/pages/adminSubscriptions/SubscriberDetail";

export const metadata = {
  title: "Subscriber",
  robots: { index: false },
};

export default async function SubscriberPage({ params }) {
  const { id } = await params;
  return <SubscriberDetail userId={id} />;
}
