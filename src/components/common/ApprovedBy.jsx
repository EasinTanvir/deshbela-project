export default function ApprovedBy({ approver, className = "text-xs" }) {
  if (!approver) return null;

  return (
    <span className={`text-muted ${className}`}>
      Approved by <span className="font-semibold text-ink">{approver.name}</span> ({approver.role})
    </span>
  );
}
