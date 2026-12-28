import Link from "next/link";

export default function SideAdSample() {
  return (
    <Link
      href="/advertise"
      className="absolute inset-0 flex flex-col items-center justify-center gap-2 border border-dashed border-rule px-6 text-center hover:bg-paper"
    >
      <span className="font-serif text-2xl font-bold text-ink">Your ad here</span>
      <span className="text-sm text-muted">300 × 250 side banner</span>
      <span className="mt-2 bg-brand px-4 py-2 text-sm font-semibold text-paper">Advertise with us</span>
    </Link>
  );
}
