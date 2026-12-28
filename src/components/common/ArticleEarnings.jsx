import StatCard from "@/components/common/StatCard";
import { formatTaka } from "@/lib/earnings";

export default function ArticleEarnings({ earnings }) {
  const single = earnings.reporters.length === 1 ? earnings.reporters[0] : null;

  return (
    <section aria-label="Earnings of this article" className="mt-8 border-t-[3px] border-rule pt-4">
      <h2 className="font-serif text-xl font-bold text-ink">{earnings.isStaff ? "Earnings (visible to staff)" : "Your earnings from this story"}</h2>

      <div className="mt-3 grid grid-cols-2 gap-4">
        <StatCard label="Total views" value={earnings.views.toLocaleString("en-US")} />
        <StatCard
          label={earnings.isStaff ? "Total earning" : "You earned"}
          value={formatTaka(earnings.total)}
          tone="text-brand"
          note={single && !single.isMonetized ? "Regular Reporter: no pay rate yet" : undefined}
        />
      </div>

      {earnings.isStaff && earnings.reporters.length > 0 && (
        <ul className="mt-3 divide-y divide-line border-y border-line text-sm">
          {earnings.reporters.map((reporter) => (
            <li key={reporter.userId} className="flex items-baseline justify-between gap-4 py-2">
              <span className="text-ink">
                {reporter.name}
                <span className="text-muted"> · {reporter.isMonetized ? "Monetized Reporter" : "Regular Reporter"}</span>
              </span>
              <span className="font-semibold tabular-nums text-ink">{formatTaka(reporter.earned)}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
