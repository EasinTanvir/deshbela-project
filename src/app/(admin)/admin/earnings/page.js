import EarningsDesk from "@/components/pages/admin/EarningsDesk";

export const metadata = {
  title: "Monetized authors",
  robots: { index: false },
};

export default function EarningsPage({ searchParams }) {
  return <EarningsDesk searchParams={searchParams} />;
}
