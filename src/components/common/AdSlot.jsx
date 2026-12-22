import AdScriptFrame from "@/components/common/AdScriptFrame";
import MediaImage from "@/components/common/MediaImage";
import { getActiveAd } from "@/lib/adData";
import { findAdScript } from "@/lib/adScriptData";

const sizes = {
  leaderboard: "h-[100px] max-w-[320px] md:h-[90px] md:max-w-[728px] lg:max-w-[970px]",
  rectangle: "h-[250px] max-w-[300px]",
};

const placements = {
  leaderboard: ["placement-1", "placement-2"],
  rectangle: ["placement-3"],
};

export default async function AdSlot({ size = "leaderboard", page = "all" }) {
  const script = await findAdScript(size, page);
  const ad = script ? null : await getActiveAd(placements[size]);

  return (
    <div role="complementary" aria-label="Advertisement" className="w-full text-center">
      <p className="mb-1 text-[11px] uppercase tracking-widest text-muted">Advertisement</p>
      <div className={`relative mx-auto flex w-full items-center justify-center border border-line bg-surface ${sizes[size]}`}>
        {script ? (
          <AdScriptFrame code={script.code} title={`Advertisement: ${script.name}`} />
        ) : ad && ad.imageUrl ? (
          <a href={ad.targetUrl} target="_blank" rel="sponsored noopener noreferrer" className="absolute inset-0">
            <MediaImage file={ad.imageUrl} alt={ad.title} sizes="970px" />
          </a>
        ) : (
          <span className="text-sm text-muted">Ad space</span>
        )}
      </div>
    </div>
  );
}
