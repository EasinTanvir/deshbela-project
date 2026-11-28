import ReporterManager from "@/components/pages/admin/ReporterManager";

export const metadata = {
  title: "Reporters",
  robots: { index: false },
};

export default function ReportersPage({ searchParams }) {
  return <ReporterManager searchParams={searchParams} />;
}
