import Link from "next/link";
import SiteLogo from "@/components/common/SiteLogo";

export default function SidebarBrand({ site, label }) {
  return (
    <Link href="/" className="flex h-16 shrink-0 items-center border-b border-line px-5" aria-label={`${site.name} home page`}>
      <span className="min-w-0">
        <SiteLogo
          site={site}
          imageClass="block h-8 max-w-36"
          textClass="block truncate font-[family-name:var(--font-playfair)] text-xl font-black uppercase leading-none tracking-tight text-ink"
        />
        <span className="mt-1 block truncate text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">{label}</span>
      </span>
    </Link>
  );
}
