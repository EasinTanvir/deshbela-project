import DashboardShell from "@/components/dashboard/DashboardShell";
import PanelNav from "@/components/dashboard/PanelNav";
import { ACCOUNT_MENU } from "@/constants/panelMenus";

export default function AccountLayout({ children }) {
  return (
    <DashboardShell panelLabel="My account" menu={<PanelNav label="My account" groups={ACCOUNT_MENU} />}>
      {children}
    </DashboardShell>
  );
}
