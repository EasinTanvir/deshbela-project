const HOSTS = {
  sandbox: "https://sandbox.sslcommerz.com",
  live: "https://securepay.sslcommerz.com",
};

function gatewayHost() {
  return process.env.SSLCOMMERZ_MODE === "live" ? HOSTS.live : HOSTS.sandbox;
}

function storeKeys() {
  return { store_id: process.env.STORE_ID || "", store_passwd: process.env.STORE_PASSWD || "" };
}

export function isGatewayReady() {
  const keys = storeKeys();
  return Boolean(keys.store_id && keys.store_passwd);
}

export async function startGatewayPayment({ payment, customer, productName, urls }) {
  const body = new URLSearchParams({
    ...storeKeys(),
    total_amount: payment.amount.toFixed(2),
    currency: "BDT",
    tran_id: payment.tranId,
    success_url: urls.success,
    fail_url: urls.fail,
    cancel_url: urls.cancel,
    ipn_url: urls.ipn,
    emi_option: "0",
    shipping_method: "NO",
    num_of_item: "1",
    product_name: productName,
    product_category: "Subscription",
    product_profile: "non-physical-goods",
    cus_name: customer.name,
    cus_email: customer.email,
    cus_add1: "Dhaka",
    cus_city: "Dhaka",
    cus_postcode: "1000",
    cus_country: "Bangladesh",
    cus_phone: customer.phone,
    value_a: payment.id,
  });

  try {
    const response = await fetch(`${gatewayHost()}/gwprocess/v4/api.php`, { method: "POST", body, signal: AbortSignal.timeout(20000) });
    const data = await response.json();
    if (data.status !== "SUCCESS" || !data.GatewayPageURL) {
      return { ok: false, reason: data.failedreason || "The payment gateway did not accept the request." };
    }
    return { ok: true, url: data.GatewayPageURL };
  } catch {
    return { ok: false, reason: "Could not reach the payment gateway. Please try again." };
  }
}

export async function validateGatewayPayment(valId) {
  const url = new URL(`${gatewayHost()}/validator/api/validationserverAPI.php`);
  const keys = storeKeys();
  url.searchParams.set("val_id", valId);
  url.searchParams.set("store_id", keys.store_id);
  url.searchParams.set("store_passwd", keys.store_passwd);
  url.searchParams.set("format", "json");

  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(20000), cache: "no-store" });
    return await response.json();
  } catch {
    return null;
  }
}

export function isValidPayment(result, payment) {
  if (!result) return false;
  if (result.status !== "VALID" && result.status !== "VALIDATED") return false;
  if (result.tran_id !== payment.tranId) return false;
  if ((result.currency_type || result.currency) !== "BDT") return false;
  return Math.abs(Number(result.currency_amount || result.amount) - payment.amount) < 0.01;
}
