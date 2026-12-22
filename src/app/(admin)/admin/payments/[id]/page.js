import MakePayment from "@/components/pages/admin/MakePayment";

export const metadata = {
  title: "Make a payment",
  robots: { index: false },
};

export default function MakePaymentPage({ params }) {
  return <MakePayment params={params} />;
}
