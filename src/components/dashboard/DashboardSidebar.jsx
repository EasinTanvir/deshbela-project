import SidebarBrand from "@/components/dashboard/SidebarBrand";
import SidebarFooter from "@/components/dashboard/SidebarFooter";

export default function DashboardSidebar({ site, panelLabel, children }) {
  return (
    <div className="flex h-full flex-col">
      <SidebarBrand site={site} label={panelLabel} />
      <div className="min-h-0 flex-1 overflow-y-auto px-3 py-5 [scrollbar-width:thin]">{children}</div>
      <SidebarFooter />
    </div>
  );
}
