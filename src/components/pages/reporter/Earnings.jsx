import EarningsDetails from "@/components/pages/reporter/EarningsDetails";
import ReporterShell from "@/components/pages/reporter/ReporterShell";

export default function Earnings() {
  return (
    <ReporterShell title="My earnings" href="/reporter/earnings">
      <EarningsDetails />
    </ReporterShell>
  );
}
