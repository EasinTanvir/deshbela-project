import Link from "next/link";

export default function SectionTitle({ title, href }) {
  return (
    <div className="mb-5 flex items-baseline justify-between border-t-4 border-double border-ink pt-2 in-data-[dashboard]:mb-4 in-data-[dashboard]:items-center in-data-[dashboard]:border-0 in-data-[dashboard]:pt-0">
      <h2 className="font-serif text-2xl font-bold tracking-tight text-ink in-data-[dashboard]:text-lg in-data-[dashboard]:font-semibold">{title}</h2>
      {href && (
        <Link href={href} className="text-xs font-semibold uppercase tracking-wider text-brand hover:underline">
          More
        </Link>
      )}
    </div>
  );
}
