import ReporterEarningDesk from "@/components/pages/admin/ReporterEarningDesk";

export const metadata = {
  title: "Reporter earning",
  robots: { index: false },
};

export default function ReporterEarningPage({ params }) {
  return <ReporterEarningDesk params={params} />;
}
