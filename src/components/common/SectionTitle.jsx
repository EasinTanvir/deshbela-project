import Link from "next/link";

export default function SectionTitle({ title, href }) {
  return (
    <div className="mb-5 flex items-baseline justify-between border-t-4 border-double border-ink pt-2">
      <h2 className="font-serif text-2xl font-bold tracking-tight text-ink">{title}</h2>
      {href && (
        <Link href={href} className="text-xs font-semibold uppercase tracking-wider text-brand hover:underline">
          More
        </Link>
      )}
    </div>
  );
}
