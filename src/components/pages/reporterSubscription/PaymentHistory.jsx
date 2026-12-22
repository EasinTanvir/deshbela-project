import Link from "next/link";
import PaymentStatusLabel from "@/components/subscription/PaymentStatusLabel";
import { formatTaka } from "@/lib/earnings";
import formatDate, { formatDay } from "@/lib/formatDate";
import { invoiceNumber } from "@/lib/subscription/billing";
import { planName } from "@/lib/subscription/plans";

export default function PaymentHistory({ payments, invoiceBase, showPerson = false }) {
  if (payments.length === 0) {
    return <p className="rounded-xl border border-dashed border-line py-10 text-center text-sm text-muted">No payments yet.</p>;
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-line">
      <table className="w-full min-w-[44rem] text-left text-sm">
        <thead className="bg-desk/60">
          <tr className="text-xs text-muted">
            <th scope="col" className="px-4 py-3 font-medium">Date</th>
            {showPerson && <th scope="col" className="px-4 py-3 font-medium">Reporter</th>}
            <th scope="col" className="px-4 py-3 font-medium">Plan and period</th>
            <th scope="col" className="px-4 py-3 text-right font-medium">Amount</th>
            <th scope="col" className="px-4 py-3 font-medium">Status</th>
            <th scope="col" className="px-4 py-3 text-right font-medium">Invoice</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {payments.map((payment) => (
            <tr key={payment.id}>
              <td className="px-4 py-3 text-ink">
                {formatDate(payment.paidAt || payment.createdAt)}
                <span className="block font-mono text-xs text-muted">{payment.tranId}</span>
              </td>
              {showPerson && (
                <td className="px-4 py-3">
                  <Link href={`/admin/subscriptions/${payment.userId}`} className="font-semibold text-ink hover:text-primary">
                    {payment.name}
                  </Link>
                  <span className="block text-xs text-muted">{payment.email}</span>
                </td>
              )}
              <td className="px-4 py-3 text-ink">
                {planName(payment.plan)}
                {payment.periodStart && (
                  <span className="block text-xs text-muted">
                    {formatDay(payment.periodStart)} to {formatDay(payment.periodEnd)}
                  </span>
                )}
              </td>
              <td className="px-4 py-3 text-right tabular-nums">
                <span className="font-semibold text-ink">{formatTaka(payment.amount)}</span>
                {payment.discountAmount > 0 && <span className="block text-xs text-ok">{formatTaka(payment.discountAmount)} off</span>}
              </td>
              <td className="px-4 py-3">
                <PaymentStatusLabel payment={payment} />
              </td>
              <td className="px-4 py-3 text-right">
                {payment.status === "PAID" ? (
                  <span className="inline-flex gap-3">
                    <Link href={`${invoiceBase}/${payment.id}`} className="font-semibold text-primary hover:underline">
                      {invoiceNumber(payment)}
                    </Link>
                    <a href={`/api/subscription/invoice/${payment.id}`} className="text-muted hover:text-primary hover:underline">
                      PDF
                    </a>
                  </span>
                ) : (
                  <span className="text-xs text-muted">None</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
