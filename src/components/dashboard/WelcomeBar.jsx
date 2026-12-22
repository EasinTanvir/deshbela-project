import Link from "next/link";
import { Plus } from "lucide-react";

export default function WelcomeBar({ kicker, name, text, actionHref, actionLabel }) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-line bg-surface p-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">{kicker}</p>
        <p className="mt-1 text-xl font-semibold text-ink">Welcome back, {name.split(" ")[0]}</p>
        <p className="mt-1 text-sm text-muted">{text}</p>
      </div>
      <Link
        href={actionHref}
        className="inline-flex items-center gap-2 self-start rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-paper hover:bg-primary-dark sm:self-auto"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        {actionLabel}
      </Link>
    </div>
  );
}
