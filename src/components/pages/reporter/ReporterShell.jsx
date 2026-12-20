import DashboardShell from "@/components/dashboard/DashboardShell";
import DashboardTitle from "@/components/dashboard/DashboardTitle";
import SidebarNav from "@/components/dashboard/SidebarNav";

const reporterGroups = [
  {
    label: "Menu",
    links: [
      { label: "Dashboard", href: "/reporter", icon: "LayoutDashboard" },
      { label: "My articles", href: "/reporter/articles", icon: "FileText" },
      { label: "Write an article", href: "/reporter/articles/new", icon: "SquarePen" },
      { label: "My media", href: "/reporter/media", icon: "Image" },
    ],
  },
  {
    label: "Account",
    links: [
      { label: "My profile", href: "/reporter/profile", icon: "UserRound" },
      { label: "Earnings", href: "/reporter/earnings", icon: "Wallet" },
      { label: "Performance", href: "/reporter/performance", icon: "ChartColumn" },
    ],
  },
];

export default function ReporterShell({ title, href, menuHref = href, parent, children }) {
  const breadcrumbItems = [{ label: "Reporter desk", href: "/reporter" }];
  if (parent) breadcrumbItems.push(parent);
  if (href && href !== "/reporter") breadcrumbItems.push({ label: title, href });

  return (
    <DashboardShell
      panelLabel="Reporter desk"
      menu={<SidebarNav label="Reporter desk" groups={reporterGroups} activeHref={menuHref} />}
    >
      <DashboardTitle items={breadcrumbItems} title={title} />
      {children}
    </DashboardShell>
  );
}
