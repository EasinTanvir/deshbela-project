import Link from "next/link";

export default function SidebarBrand({ name, label }) {
  return (
    <Link href="/" className="flex h-16 shrink-0 items-center border-b border-line px-5" aria-label={`${name} home page`}>
      <span className="min-w-0">
        <span className="block truncate font-[family-name:var(--font-playfair)] text-xl font-black uppercase leading-none tracking-tight text-ink">
          {name}
        </span>
        <span className="mt-1 block truncate text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">{label}</span>
      </span>
    </Link>
  );
}
