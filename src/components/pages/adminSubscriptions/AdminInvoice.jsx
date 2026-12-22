import { notFound } from "next/navigation";
import InvoiceSheet from "@/components/subscription/InvoiceSheet";
import { requireEditor } from "@/lib/currentUser";
import { getSiteConfig } from "@/lib/siteData";
import { getPaymentWithUser } from "@/lib/subscription/subscriptionData";

export default async function AdminInvoice({ paymentId }) {
  await requireEditor();
  const [payment, site] = await Promise.all([getPaymentWithUser(paymentId), getSiteConfig()]);
  if (!payment || payment.status !== "PAID") notFound();

  return <InvoiceSheet payment={payment} site={site} />;
}
