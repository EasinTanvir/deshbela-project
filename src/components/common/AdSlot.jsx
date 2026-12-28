import AdScriptFrame from "@/components/common/AdScriptFrame";
import MediaImage from "@/components/common/MediaImage";
import SideAdSample from "@/components/common/SideAdSample";
import { getActiveAd } from "@/lib/adData";
import { findAdScript } from "@/lib/adScriptData";

const sizes = {
  middle: "h-[100px] max-w-[320px] md:h-[90px] md:max-w-[728px] lg:max-w-[970px]",
  side: "h-[250px] max-w-[300px]",
};

const placements = {
  middle: ["placement-1", "placement-2"],
  side: ["placement-3"],
};

export default async function AdSlot({ page, position = "middle" }) {
  const script = await findAdScript(page, position);
  const ad = script ? null : await getActiveAd(placements[position]);

  const sample = !script && !ad?.imageUrl;
  if (sample && position !== "side") return null;

  return (
    <div role="complementary" aria-label="Advertisement" className="w-full text-center">
      <p className="mb-1 text-[11px] uppercase tracking-widest text-muted">Advertisement</p>
      <div className={`relative mx-auto flex w-full items-center justify-center border border-line bg-surface ${sizes[position]}`}>
        {sample && <SideAdSample />}
        {script && <AdScriptFrame code={script.code} title={`Advertisement: ${script.name}`} />}
        {ad?.imageUrl && (
          <a href={ad.targetUrl} target="_blank" rel="sponsored noopener noreferrer" className="absolute inset-0">
            <MediaImage file={ad.imageUrl} alt={ad.title} sizes="970px" />
          </a>
        )}
      </div>
    </div>
  );
}
