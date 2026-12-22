import { NextResponse } from "next/server";
import { getSiteUrl } from "@/lib/siteUrl";
import { isValidPayment, validateGatewayPayment } from "@/lib/subscription/sslcommerz";
import { closePayment, completePayment, getPaymentByTranId } from "@/lib/subscription/subscriptionData";

async function readFields(request) {
  if (request.method === "POST") {
    const form = await request.formData();
    return Object.fromEntries(form.entries());
  }
  return Object.fromEntries(new URL(request.url).searchParams.entries());
}

async function confirmPayment(payment, valId) {
  if (payment.status === "PAID") return true;
  if (!valId) return false;

  const result = await validateGatewayPayment(String(valId));
  if (!isValidPayment(result, payment)) return false;

  await completePayment(payment, { valId: String(valId), bankTranId: result.bank_tran_id || null, cardType: result.card_type || null });
  return true;
}

async function handle(request, { params }) {
  const { outcome } = await params;
  const fields = await readFields(request);
  const payment = fields.tran_id ? await getPaymentByTranId(String(fields.tran_id)) : null;

  if (outcome === "ipn") {
    if (payment && fields.status === "VALID") await confirmPayment(payment, fields.val_id);
    return new NextResponse("OK");
  }

  const siteUrl = await getSiteUrl();
  if (!payment) return NextResponse.redirect(`${siteUrl}/reporter/subscription/result`, 303);

  if (outcome === "success") {
    const confirmed = await confirmPayment(payment, fields.val_id);
    if (!confirmed) await closePayment(payment, "FAILED", "The payment could not be confirmed with the bank.");
  } else if (outcome === "cancel") {
    await closePayment(payment, "CANCELLED", "You cancelled the payment.");
  } else {
    await closePayment(payment, "FAILED", String(fields.error || "The payment did not go through."));
  }

  return NextResponse.redirect(`${siteUrl}/reporter/subscription/result?payment=${payment.id}`, 303);
}

export const GET = handle;
export const POST = handle;
