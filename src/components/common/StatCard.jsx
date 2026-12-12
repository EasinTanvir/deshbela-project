import Link from "next/link";

export default function StatCard({ label, value, note, href, tone = "text-ink" }) {
  const content = (
    <>
      <span className="block text-xs font-semibold uppercase tracking-wider text-muted">{label}</span>
      <span className={`mt-2 block font-serif text-4xl font-bold leading-none ${tone}`}>{value}</span>
      {note && <span className="mt-3 block border-t border-line pt-2 text-xs text-muted">{note}</span>}
    </>
  );

  const className = "block h-full border border-line border-t-2 border-t-ink bg-surface p-4";

  if (href) {
    return (
      <Link href={href} className={`${className} hover:bg-paper`}>
        {content}
      </Link>
    );
  }

  return <div className={className}>{content}</div>;
}
