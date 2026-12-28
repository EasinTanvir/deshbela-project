import { AD_COUNTS, AD_GAPS } from "@/constants/adScriptOptions";

const selectClass = "w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-primary";

export default function AdInTextFields({ adCount, everyParagraphs, errors }) {
  return (
    <div className="space-y-4">
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold text-ink">How many ads</span>
        <select name="adCount" defaultValue={adCount} className={selectClass}>
          {AD_COUNTS.map((count) => (
            <option key={count} value={count}>
              {count} {count === 1 ? "ad" : "ads"}
            </option>
          ))}
        </select>
        {errors.adCount && <span className="mt-1 block text-sm text-brand">{errors.adCount}</span>}
      </label>

      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold text-ink">Show the ad</span>
        <select name="everyParagraphs" defaultValue={everyParagraphs} className={selectClass}>
          {AD_GAPS.map((gap) => (
            <option key={gap.value} value={gap.value}>
              {gap.label}
            </option>
          ))}
        </select>
        {errors.everyParagraphs && <span className="mt-1 block text-sm text-brand">{errors.everyParagraphs}</span>}
      </label>

      <p className="text-xs text-muted">
        A short story shows fewer ads. With 3 paragraphs and 5 ads, only 3 ads show.
      </p>
    </div>
  );
}
