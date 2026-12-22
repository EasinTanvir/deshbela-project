import PaymentResult from "@/components/pages/reporterSubscription/PaymentResult";

export const metadata = {
  title: "Payment",
  robots: { index: false },
};

export default async function PaymentResultPage({ searchParams }) {
  const { payment } = await searchParams;
  return <PaymentResult paymentId={typeof payment === "string" ? payment : ""} />;
}
