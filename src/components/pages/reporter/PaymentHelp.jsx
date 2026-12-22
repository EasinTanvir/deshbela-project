export default function PaymentHelp({ contact, reporterName }) {
  const subject = encodeURIComponent(`Payment question from ${reporterName}`);

  return (
    <div className="max-w-2xl space-y-3 text-ink">
      <p>
        If a payment is missing, the amount looks wrong or you want to change your bKash or bank details, contact the administrator. Please
        keep the date and the reference of the payment ready.
      </p>
      <dl className="divide-y divide-line border-y border-line text-sm">
        <div className="flex flex-wrap justify-between gap-2 py-3">
          <dt className="font-semibold text-muted">Phone</dt>
          <dd>
            <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`} className="font-semibold text-ink hover:underline">
              {contact.phone}
            </a>
          </dd>
        </div>
        <div className="flex flex-wrap justify-between gap-2 py-3">
          <dt className="font-semibold text-muted">Email</dt>
          <dd>
            <a href={`mailto:${contact.email}?subject=${subject}`} className="font-semibold text-primary hover:underline">
              {contact.email}
            </a>
          </dd>
        </div>
        <div className="flex flex-wrap justify-between gap-2 py-3">
          <dt className="font-semibold text-muted">Office hours</dt>
          <dd className="text-ink">{contact.officeHours}</dd>
        </div>
      </dl>
    </div>
  );
}
