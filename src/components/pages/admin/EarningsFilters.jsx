import Link from "next/link";
import { isFiltered, MONEY_FILTERS, SORTS } from "@/lib/earningsFilter";

const selectClass = "w-full border border-line bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-ink";

export default function EarningsFilters({ filters }) {
  return (
    <form method="get" action="/admin/earnings" className="grid gap-3 border border-line bg-surface p-4 sm:grid-cols-2 lg:grid-cols-5">
      <div className="lg:col-span-2">
        <label htmlFor="earn-q" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-muted">
          Reporter name
        </label>
        <input id="earn-q" name="q" type="search" defaultValue={filters.q} placeholder="Search" className={selectClass} />
      </div>

      <div>
        <label htmlFor="earn-money" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-muted">
          Earning
        </label>
        <select id="earn-money" name="money" defaultValue={filters.money} className={selectClass}>
          {MONEY_FILTERS.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="earn-min" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-muted">
          Earned at least (taka)
        </label>
        <input id="earn-min" name="min" type="number" min="0" step="1" defaultValue={filters.min || ""} className={selectClass} />
      </div>

      <div>
        <label htmlFor="earn-sort" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-muted">
          Sort by
        </label>
        <select id="earn-sort" name="sort" defaultValue={filters.sort} className={selectClass}>
          {SORTS.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-4 sm:col-span-2 lg:col-span-5">
        <button type="submit" className="rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-paper hover:bg-primary-dark">
          Apply
        </button>
        {isFiltered(filters) && (
          <Link href="/admin/earnings" className="text-sm font-semibold text-muted hover:underline">
            Clear filters
          </Link>
        )}
      </div>
    </form>
  );
}
