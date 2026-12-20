import Link from "next/link";

export default function SidebarBrand({ name, label }) {
  return (
    <Link href="/" className="flex items-center gap-3 px-2" aria-label={`${name} home page`}>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand font-serif text-xl font-black text-paper">
        {name.charAt(0)}
      </span>
      <span className="min-w-0">
        <span className="block truncate font-serif text-xl font-black uppercase leading-none tracking-tight text-ink">{name}</span>
        <span className="mt-1 block truncate text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">{label}</span>
      </span>
    </Link>
  );
}
