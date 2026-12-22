import DashboardShell from "@/components/dashboard/DashboardShell";
import PanelNav from "@/components/dashboard/PanelNav";
import { REPORTER_MENU } from "@/constants/panelMenus";

export default function ReporterLayout({ children }) {
  return (
    <DashboardShell panelLabel="Reporter desk" menu={<PanelNav label="Reporter desk" groups={REPORTER_MENU} />}>
      {children}
    </DashboardShell>
  );
}
