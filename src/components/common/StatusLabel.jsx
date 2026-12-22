import { statusLabel } from "@/lib/articleStatus";

const STATUS_COLOURS = {
  DRAFT: "bg-desk text-muted",
  IN_REVIEW: "bg-warn/10 text-warn",
  REJECTED: "bg-brand-soft text-brand",
  SCHEDULED: "bg-info/10 text-info",
  PUBLISHED: "bg-ok/10 text-ok",
};

export default function StatusLabel({ status }) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_COLOURS[status] || STATUS_COLOURS.DRAFT}`}>
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
      {statusLabel(status)}
    </span>
  );
}
