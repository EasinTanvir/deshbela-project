import Link from "next/link";

export default function DashboardCard({ title, href, linkLabel = "View all", className = "", children }) {
  return (
    <section className={`min-w-0 rounded-xl border border-line bg-paper shadow-sm ${className}`}>
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3.5">
        <h2 className="text-base font-semibold text-ink">{title}</h2>
        {href && (
          <Link href={href} className="rounded-md px-2 py-1 text-xs font-semibold text-primary hover:bg-primary-soft">
            {linkLabel}
          </Link>
        )}
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
}
