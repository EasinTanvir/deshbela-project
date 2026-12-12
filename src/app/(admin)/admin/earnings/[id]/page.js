import ReporterEarningDesk from "@/components/pages/admin/ReporterEarningDesk";

export const metadata = {
  title: "Author earnings",
  robots: { index: false },
};

export default function ReporterEarningPage({ params }) {
  return <ReporterEarningDesk params={params} />;
}
