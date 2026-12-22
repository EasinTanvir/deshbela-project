import Link from "next/link";
import { Globe } from "lucide-react";

export default function SidebarFooter() {
  return (
    <div className="border-t border-line p-3">
      <Link
        href="/"
        className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-ink/75 hover:bg-desk hover:text-ink"
      >
        <Globe className="h-[18px] w-[18px] shrink-0 text-muted" strokeWidth={1.75} aria-hidden="true" />
        Back to website
      </Link>
    </div>
  );
}
