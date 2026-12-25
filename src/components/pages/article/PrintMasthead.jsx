import SiteLogo from "@/components/common/SiteLogo";

export default function PrintMasthead({ site }) {
  return (
    <div className="hidden border-b-4 border-double border-ink pb-3 text-center print:block">
      <SiteLogo
        site={site}
        imageClass="mx-auto h-20 max-w-72"
        textClass="block font-serif text-5xl font-black uppercase leading-none tracking-tight text-ink"
      />
      {!site.logoUrl && <p className="mt-2 text-xs font-semibold uppercase tracking-[0.25em] text-muted">{site.tagline}</p>}
    </div>
  );
}
