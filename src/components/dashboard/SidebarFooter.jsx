import Link from "next/link";
import { Globe } from "lucide-react";

export default function SidebarFooter() {
  return (
    <div className="border-t border-line pt-3">
      <Link href="/" className="flex items-center gap-3 rounded-xl px-3 py-2 text-[15px] text-ink/80 hover:bg-paper/70 hover:text-ink">
        <Globe className="h-[18px] w-[18px] shrink-0 text-muted" strokeWidth={1.75} aria-hidden="true" />
        Back to website
      </Link>
    </div>
  );
}
