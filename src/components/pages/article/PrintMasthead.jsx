export default function PrintMasthead({ siteName, tagline }) {
  return (
    <div className="hidden border-b-4 border-double border-ink pb-3 text-center print:block">
      <p className="font-serif text-5xl font-black uppercase leading-none tracking-tight text-ink">{siteName}</p>
      <p className="mt-2 text-xs font-semibold uppercase tracking-[0.25em] text-muted">{tagline}</p>
    </div>
  );
}
