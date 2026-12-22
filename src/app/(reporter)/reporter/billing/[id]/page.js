import ReporterInvoice from "@/components/pages/reporterSubscription/ReporterInvoice";

export const metadata = {
  title: "Invoice",
  robots: { index: false },
};

export default async function InvoicePage({ params }) {
  const { id } = await params;
  return <ReporterInvoice paymentId={id} />;
}
