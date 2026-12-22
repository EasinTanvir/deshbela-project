import { notFound } from "next/navigation";
import InvoiceSheet from "@/components/subscription/InvoiceSheet";
import ReporterShell from "@/components/pages/reporter/ReporterShell";
import { requireReporter } from "@/lib/currentUser";
import { getSiteConfig } from "@/lib/siteData";
import { invoiceNumber } from "@/lib/subscription/billing";
import { getPaymentWithUser } from "@/lib/subscription/subscriptionData";

export default async function ReporterInvoice({ paymentId }) {
  const user = await requireReporter();
  const [payment, site] = await Promise.all([getPaymentWithUser(paymentId), getSiteConfig()]);
  if (!payment || payment.userId !== user.id || payment.status !== "PAID") notFound();

  return (
    <ReporterShell title={`Invoice ${invoiceNumber(payment)}`} href={`/reporter/billing/${payment.id}`} parent={{ label: "Billing", href: "/reporter/billing" }}>
      <InvoiceSheet payment={payment} site={site} />
    </ReporterShell>
  );
}
