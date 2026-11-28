import Reporters from "@/components/pages/admin/Reporters";

export const metadata = {
  title: "Reporters",
  robots: { index: false },
};

export default function ReportersPage({ searchParams }) {
  return <Reporters searchParams={searchParams} />;
}
