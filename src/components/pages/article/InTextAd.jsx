import AdScriptFrame from "@/components/common/AdScriptFrame";

export default function InTextAd({ ad, number }) {
  return (
    <div role="complementary" aria-label="Advertisement" className="py-2 text-center font-sans">
      <p className="mb-1 text-[11px] uppercase tracking-widest text-muted">Advertisement</p>
      <div className="relative mx-auto h-[250px] w-full max-w-[300px] border border-line bg-surface">
        <AdScriptFrame code={ad.code} title={`Advertisement ${number}: ${ad.name}`} />
      </div>
    </div>
  );
}
