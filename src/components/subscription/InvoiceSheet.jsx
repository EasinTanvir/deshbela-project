import { Download } from "lucide-react";
import SiteLogo from "@/components/common/SiteLogo";
import PrintButton from "@/components/subscription/PrintButton";
import { formatTaka } from "@/lib/earnings";
import { formatDay } from "@/lib/formatDate";
import { invoiceNumber } from "@/lib/subscription/billing";
import { planName } from "@/lib/subscription/plans";

export default function InvoiceSheet({ payment, site }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-end gap-2 print:hidden">
        <PrintButton />
        <a
          href={`/api/subscription/invoice/${payment.id}`}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-paper hover:bg-primary-dark"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Download PDF
        </a>
      </div>

      <article className="mx-auto max-w-3xl rounded-xl border border-line p-6 sm:p-10 print:max-w-none print:border-0 print:p-0">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-4">
          <div>
            <SiteLogo
              site={site}
              imageClass="h-14 max-w-48"
              textClass="block font-[family-name:var(--font-playfair)] text-3xl font-black uppercase tracking-tight text-ink"
            />
            <p className="text-sm text-muted">Reporter subscription</p>
          </div>
          <div className="text-right">
            <p className="text-xl font-bold tracking-wide text-primary">INVOICE</p>
            <p className="text-sm text-muted">{invoiceNumber(payment)}</p>
          </div>
        </header>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">Billed to</p>
            <p className="mt-1 font-semibold text-ink">{payment.name}</p>
            <p className="text-sm text-muted">{payment.email}</p>
          </div>
          <div className="sm:text-right">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">Paid on</p>
            <p className="mt-1 font-semibold text-ink">{formatDay(payment.paidAt)}</p>
            <p className="break-all text-sm text-muted">Transaction {payment.tranId}</p>
          </div>
        </div>

        <table className="mt-10 w-full text-sm">
          <thead>
            <tr className="border-b border-line text-left text-xs uppercase tracking-wider text-muted">
              <th scope="col" className="pb-2 font-semibold">Description</th>
              <th scope="col" className="pb-2 text-right font-semibold">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-line">
              <td className="py-3">
                <p className="font-semibold text-ink">{planName(payment.plan)} reporter subscription</p>
                <p className="text-xs text-muted">
                  {formatDay(payment.periodStart)} to {formatDay(payment.periodEnd)}
                </p>
              </td>
              <td className="py-3 text-right tabular-nums text-ink">{formatTaka(payment.listPrice)}</td>
            </tr>
            {payment.discountAmount > 0 && (
              <tr className="border-b border-line">
                <td className="py-3 text-ok">Discount: {payment.discountLabel}</td>
                <td className="py-3 text-right tabular-nums text-ok">- {formatTaka(payment.discountAmount)}</td>
              </tr>
            )}
          </tbody>
          <tfoot>
            <tr className="border-b-2 border-ink">
              <th scope="row" className="py-4 text-left text-base font-bold text-ink">
                Total paid
              </th>
              <td className="py-4 text-right text-lg font-bold tabular-nums text-primary">{formatTaka(payment.amount)}</td>
            </tr>
          </tfoot>
        </table>

        <p className="mt-6 text-xs leading-5 text-muted">
          Paid online through SSLCommerz{payment.cardType ? ` (${payment.cardType})` : ""}. A subscription cannot be cancelled in the middle of a
          cycle. It ends on the last day of the period above.
        </p>
        <p className="mt-8 border-t border-line pt-3 text-xs text-muted">
          {site.name} · {site.contact.email} · {site.contact.phone}
        </p>
      </article>
    </div>
  );
}
