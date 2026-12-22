import AdminInvoice from "@/components/pages/adminSubscriptions/AdminInvoice";

export const metadata = {
  title: "Invoice",
  robots: { index: false },
};

export default async function AdminInvoicePage({ params }) {
  const { id } = await params;
  return <AdminInvoice paymentId={id} />;
}
