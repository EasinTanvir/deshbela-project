const BADGES = {
  OPEN: { label: "Open", colour: "bg-info/10 text-info" },
  OVERDUE: { label: "Overdue", colour: "bg-brand-soft text-brand" },
  DONE: { label: "Done", colour: "bg-ok/10 text-ok" },
};

function Badge({ type }) {
  const badge = BADGES[type];
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${badge.colour}`}>
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
      {badge.label}
    </span>
  );
}

export default function TaskStatusBadge({ timing }) {
  if (timing === "OPEN" || timing === "OVERDUE") return <Badge type={timing} />;

  return (
    <span className="inline-flex flex-wrap gap-1">
      <Badge type="DONE" />
      {timing === "LATE" && <Badge type="OVERDUE" />}
    </span>
  );
}
