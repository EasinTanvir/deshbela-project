import Link from "next/link";

export default function SidebarBrand({ name, label }) {
  return (
    <Link href="/" className="flex h-16 shrink-0 items-center gap-3 border-b border-line px-5" aria-label={`${name} home page`}>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand font-[family-name:var(--font-playfair)] text-lg font-black text-paper">
        {name.charAt(0)}
      </span>
      <span className="min-w-0">
        <span className="block truncate font-[family-name:var(--font-playfair)] text-lg font-black uppercase leading-none tracking-tight text-ink">
          {name}
        </span>
        <span className="mt-1 block truncate text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">{label}</span>
      </span>
    </Link>
  );
}
