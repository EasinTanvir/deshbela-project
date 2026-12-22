import { markReplied } from "@/actions/admin/messageActions";
import ActionButton from "@/components/common/ActionButton";
import formatDate from "@/lib/formatDate";

export default function InquiryList({ inquiries }) {
  if (inquiries.length === 0) {
    return <p className="border-y border-line py-8 text-center text-muted">No advertiser has written yet.</p>;
  }

  return (
    <ul className="divide-y divide-line border-y border-line">
      {inquiries.map((inquiry) => (
        <li key={inquiry.id} className="py-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-semibold text-ink">
              {inquiry.name}
              {inquiry.status === "NEW" && (
                <span className="ml-2 text-xs font-semibold uppercase tracking-wide text-brand">New</span>
              )}
            </p>
            <time dateTime={inquiry.createdAt} className="text-xs text-muted">
              {formatDate(inquiry.createdAt)}
            </time>
          </div>
          <p className="mt-1 leading-relaxed text-ink">{inquiry.message}</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
            <a href={`mailto:${inquiry.email}`} className="font-semibold text-primary hover:underline">
              Reply to {inquiry.email}
            </a>
            <a href={`tel:${inquiry.phone.replace(/\s/g, "")}`} className="text-muted hover:underline">
              {inquiry.phone}
            </a>
            {inquiry.status === "NEW" && (
              <ActionButton
                action={markReplied}
                fields={{ inquiryId: inquiry.id }}
                className="font-semibold text-ink hover:underline"
              >
                Mark as replied
              </ActionButton>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
