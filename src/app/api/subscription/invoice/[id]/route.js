import { NextResponse } from "next/server";
import { getCurrentUser, isEditorOrAdmin } from "@/lib/currentUser";
import { getSiteConfig } from "@/lib/siteData";
import { invoiceNumber } from "@/lib/subscription/billing";
import { buildInvoicePdf } from "@/lib/subscription/invoicePdf";
import { getPaymentWithUser } from "@/lib/subscription/subscriptionData";

export async function GET(request, { params }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ message: "Please log in." }, { status: 401 });

  const { id } = await params;
  const payment = await getPaymentWithUser(id);
  const allowed = payment && (payment.userId === user.id || isEditorOrAdmin(user));
  if (!allowed || payment.status !== "PAID") return NextResponse.json({ message: "Invoice not found." }, { status: 404 });

  const site = await getSiteConfig();
  const bytes = await buildInvoicePdf({ payment, siteName: site.name, siteContact: site.contact });

  return new NextResponse(bytes, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${invoiceNumber(payment)}.pdf"`,
      "Cache-Control": "private, no-store",
    },
  });
}
