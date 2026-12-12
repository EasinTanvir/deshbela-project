import LiveManager from "@/components/pages/admin/LiveManager";

export const metadata = {
  title: "Live streams",
  robots: { index: false },
};

export default function LiveStreamsPage({ searchParams }) {
  return <LiveManager searchParams={searchParams} />;
}
