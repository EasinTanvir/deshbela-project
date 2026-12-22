import { Search } from "lucide-react";
import Link from "next/link";

const TABS = [
  { value: "active", label: "Active" },
  { value: "ending", label: "Ending in 7 days" },
  { value: "ended", label: "Ended" },
  { value: "all", label: "All" },
];

export default function SubscriberFilters({ query, status }) {
  const link = (value) => `/admin/subscriptions?status=${value}${query ? `&q=${encodeURIComponent(query)}` : ""}`;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <nav aria-label="Subscriber status" className="flex flex-wrap gap-1 rounded-lg bg-desk p-1">
        {TABS.map((tab) => (
          <Link
            key={tab.value}
            href={link(tab.value)}
            aria-current={status === tab.value ? "page" : undefined}
            className={`rounded-md px-3 py-1.5 text-sm font-medium ${status === tab.value ? "bg-paper text-ink shadow-sm" : "text-muted hover:text-ink"}`}
          >
            {tab.label}
          </Link>
        ))}
      </nav>
      <form method="get" action="/admin/subscriptions" role="search" className="flex w-full gap-2 sm:w-auto">
        <input type="hidden" name="status" value={status} />
        <label htmlFor="subscriber-search" className="sr-only">
          Search subscribed reporters
        </label>
        <div className="relative flex-1 sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            id="subscriber-search"
            type="search"
            name="q"
            defaultValue={query}
            placeholder="Search by name or email"
            className="w-full rounded-lg border border-line bg-paper py-2 pl-9 pr-3 text-sm text-ink outline-none focus:border-primary"
          />
        </div>
        <button type="submit" className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-paper hover:bg-primary-dark">
          Search
        </button>
      </form>
    </div>
  );
}
