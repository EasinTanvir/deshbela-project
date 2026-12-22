import { Search } from "lucide-react";
import Link from "next/link";
import PaymentHistory from "@/components/pages/reporterSubscription/PaymentHistory";
import { requireEditor } from "@/lib/currentUser";
import { getAllPayments } from "@/lib/subscription/subscriptionData";

const TABS = [
  { value: "all", label: "All" },
  { value: "paid", label: "Paid" },
  { value: "pending", label: "Waiting" },
  { value: "failed", label: "Failed" },
  { value: "cancelled", label: "Cancelled" },
];

export default async function SubscriptionPaymentsDesk({ searchParams }) {
  await requireEditor();
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q.trim().slice(0, 80) : "";
  const status = TABS.some((tab) => tab.value === params.status) ? params.status : "all";
  const payments = await getAllPayments({ query, status });
  const link = (value) => `/admin/subscription-payments?status=${value}${query ? `&q=${encodeURIComponent(query)}` : ""}`;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <nav aria-label="Payment status" className="flex flex-wrap gap-1 rounded-lg bg-desk p-1">
          {TABS.map((tab) => (
            <Link
              key={tab.value}
              href={link(tab.value)}
              aria-current={status === tab.value ? "page" : undefined}
              className={`rounded-md px-3 py-1.5 text-sm font-medium ${status === tab.value ? "bg-paper text-ink shadow-sm" : "text-muted hover:text-ink"}`}
            >
              {tab.label}
            </Link>
          ))}
        </nav>
        <form method="get" action="/admin/subscription-payments" role="search" className="flex w-full gap-2 sm:w-auto">
          <input type="hidden" name="status" value={status} />
          <label htmlFor="payment-search" className="sr-only">
            Search payments
          </label>
          <div className="relative flex-1 sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              id="payment-search"
              type="search"
              name="q"
              defaultValue={query}
              placeholder="Name, email or transaction"
              className="w-full rounded-lg border border-line bg-paper py-2 pl-9 pr-3 text-sm text-ink outline-none focus:border-primary"
            />
          </div>
          <button type="submit" className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-paper hover:bg-primary-dark">
            Search
          </button>
        </form>
      </div>

      <PaymentHistory payments={payments} invoiceBase="/admin/subscription-payments" showPerson />
    </div>
  );
}
