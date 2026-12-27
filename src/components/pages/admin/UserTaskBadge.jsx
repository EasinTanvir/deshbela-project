import { ListChecks } from "lucide-react";
import Link from "next/link";

export default function UserTaskBadge({ userId, count }) {
  return (
    <Link
      href={`/admin/users/${userId}`}
      className="ml-2 inline-flex items-center gap-1 rounded-full bg-primary-soft px-2.5 py-0.5 align-middle text-xs font-semibold text-primary hover:bg-primary hover:text-paper"
    >
      <ListChecks className="h-3.5 w-3.5" aria-hidden="true" />
      Tasks {count}
    </Link>
  );
}
