import Link from "next/link";
import SiteLogo from "@/components/common/SiteLogo";

export default function SidebarBrand({ site }) {
  return (
    <Link href="/" className="flex h-16 shrink-0 items-center border-b border-line px-5" aria-label={`${site.name} home page`}>
      <SiteLogo
        site={site}
        imageClass="block h-12 max-w-52"
        textClass="block truncate font-[family-name:var(--font-playfair)] text-2xl font-black uppercase leading-none tracking-tight text-ink"
      />
    </Link>
  );
}
