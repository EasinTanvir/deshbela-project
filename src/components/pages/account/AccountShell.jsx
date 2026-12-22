import DashboardTitle from "@/components/dashboard/DashboardTitle";

export default function AccountShell({ title, href, children }) {
  const breadcrumbItems = [{ label: "My account", href: "/account" }];
  if (href !== "/account") breadcrumbItems.push({ label: title, href });

  return (
    <>
      <DashboardTitle items={breadcrumbItems} title={title} />
      {children}
    </>
  );
}
