import DashboardTitle from "@/components/dashboard/DashboardTitle";

export default function ReporterShell({ title, href, parent, children }) {
  const breadcrumbItems = [{ label: "Reporter desk", href: "/reporter" }];
  if (parent) breadcrumbItems.push(parent);
  if (href && href !== "/reporter") breadcrumbItems.push({ label: title, href });

  return (
    <>
      <DashboardTitle items={breadcrumbItems} title={title} />
      {children}
    </>
  );
}
