import SidebarBrand from "@/components/dashboard/SidebarBrand";
import SidebarFooter from "@/components/dashboard/SidebarFooter";

export default function DashboardSidebar({ siteName, panelLabel, children }) {
  return (
    <div className="flex h-full flex-col gap-4 p-3">
      <SidebarBrand name={siteName} label={panelLabel} />
      <div className="-mx-3 border-t border-line" />
      <div className="min-h-0 flex-1 overflow-y-auto px-0.5 [scrollbar-width:thin]">{children}</div>
      <SidebarFooter />
    </div>
  );
}
