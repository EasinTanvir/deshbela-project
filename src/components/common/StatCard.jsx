import Link from "next/link";

export default function StatCard({ label, value, note, href, icon: Icon, tone = "text-ink" }) {
  const content = (
    <>
      <span className="flex items-start justify-between gap-3">
        <span className="block text-xs font-semibold uppercase tracking-wider text-muted in-data-[dashboard]:text-[13px] in-data-[dashboard]:font-medium in-data-[dashboard]:normal-case in-data-[dashboard]:tracking-normal">
          {label}
        </span>
        {Icon && (
          <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand in-data-[dashboard]:flex">
            <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
          </span>
        )}
      </span>
      <span className={`mt-2 block font-serif text-4xl font-bold leading-none in-data-[dashboard]:mt-1 in-data-[dashboard]:text-3xl in-data-[dashboard]:tabular-nums ${tone}`}>{value}</span>
      {note && <span className="mt-3 block border-t border-line pt-2 text-xs text-muted">{note}</span>}
    </>
  );

  const className =
    "block h-full border border-line border-t-2 border-t-ink bg-surface p-4 in-data-[dashboard]:rounded-xl in-data-[dashboard]:border-t in-data-[dashboard]:border-t-line in-data-[dashboard]:bg-paper in-data-[dashboard]:p-5 in-data-[dashboard]:shadow-sm";

  if (href) {
    return (
      <Link href={href} className={`${className} hover:bg-surface in-data-[dashboard]:hover:border-brand/40 in-data-[dashboard]:hover:bg-paper`}>
        {content}
      </Link>
    );
  }

  return <div className={className}>{content}</div>;
}
