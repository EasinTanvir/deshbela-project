"use client";

import { usePathname } from "next/navigation";
import DashboardTitle from "@/components/dashboard/DashboardTitle";
import { adminPageFor } from "@/lib/adminPages";

export default function AdminHeader() {
  const pathname = usePathname();
  const page = adminPageFor(pathname);

  const breadcrumbItems = [{ label: "Admin panel", href: "/admin" }];
  if (page.parent) breadcrumbItems.push(page.parent);
  if (pathname !== "/admin") breadcrumbItems.push({ label: page.title, href: pathname });

  return <DashboardTitle items={breadcrumbItems} title={page.title} />;
}
