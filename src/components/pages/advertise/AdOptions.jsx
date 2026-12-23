import SectionTitle from "@/components/common/SectionTitle";

export default function AdOptions({ placements }) {
  return (
    <section className="mt-10 max-w-2xl">
      <SectionTitle title="Where your ad can appear" />
      <ul className="divide-y divide-line">
        {placements.map((placement) => (
          <li key={placement.id} className="py-3 sm:grid sm:grid-cols-[10rem_6rem_minmax(0,1fr)] sm:gap-4">
            <p className="flex items-baseline justify-between gap-3 font-serif font-semibold text-ink sm:block">
              {placement.name}
              <span className="font-sans text-sm font-normal text-muted sm:hidden">{placement.size}</span>
            </p>
            <p className="hidden whitespace-nowrap text-muted sm:block">{placement.size}</p>
            <p className="mt-1 text-ink sm:mt-0">{placement.where}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
