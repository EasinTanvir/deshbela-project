"use client";

import { usePathname } from "next/navigation";
import SideMenu from "@/components/common/SideMenu";
import { adminPageFor } from "@/lib/adminPages";

export default function AdminSideMenu({ links }) {
  const pathname = usePathname();

  return <SideMenu label="Admin panel" links={links} activeHref={adminPageFor(pathname).menuHref} />;
}
