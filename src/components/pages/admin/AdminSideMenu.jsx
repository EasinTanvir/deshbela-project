"use client";

import { usePathname } from "next/navigation";
import SidebarNav from "@/components/dashboard/SidebarNav";
import { adminPageFor } from "@/lib/adminPages";

export default function AdminSideMenu({ groups }) {
  const pathname = usePathname();

  return <SidebarNav label="Admin panel" groups={groups} activeHref={adminPageFor(pathname).menuHref} />;
}
