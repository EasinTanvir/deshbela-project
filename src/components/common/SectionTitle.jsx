import Link from "next/link";

export default function SectionTitle({ title, href, size = "large" }) {
  if (size === "small") {
    return (
      <div className="mb-4 flex items-baseline justify-between border-b border-ink pb-1.5">
        <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-ink">{title}</h2>
        {href && (
          <Link href={href} className="text-[11px] font-semibold uppercase tracking-wider text-brand hover:underline">
            More
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="mb-5 flex items-baseline justify-between border-t-4 border-double border-ink pt-2 in-data-[dashboard]:mb-4 in-data-[dashboard]:items-center in-data-[dashboard]:border-0 in-data-[dashboard]:pt-0">
      <h2 className="font-serif text-2xl font-bold tracking-tight text-ink in-data-[dashboard]:text-base in-data-[dashboard]:font-semibold">{title}</h2>
      {href && (
        <Link
          href={href}
          className="text-xs font-semibold uppercase tracking-wider text-brand hover:underline in-data-[dashboard]:rounded-md in-data-[dashboard]:px-2 in-data-[dashboard]:py-1 in-data-[dashboard]:normal-case in-data-[dashboard]:tracking-normal in-data-[dashboard]:text-primary in-data-[dashboard]:hover:bg-primary-soft in-data-[dashboard]:hover:no-underline"
        >
          More
        </Link>
      )}
    </div>
  );
}
