import SidebarBrand from "@/components/dashboard/SidebarBrand";
import SidebarFooter from "@/components/dashboard/SidebarFooter";

export default function DashboardSidebar({ siteName, panelLabel, children }) {
  return (
    <div className="flex h-full flex-col">
      <SidebarBrand name={siteName} label={panelLabel} />
      <div className="min-h-0 flex-1 overflow-y-auto px-3 py-5 [scrollbar-width:thin]">{children}</div>
      <SidebarFooter />
    </div>
  );
}
