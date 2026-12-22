"use client";

import { usePathname } from "next/navigation";
import SidebarNav from "@/components/dashboard/SidebarNav";

function findActiveHref(groups, pathname) {
  const hrefs = groups.flatMap((group) => group.links.map((link) => link.href));
  const matches = hrefs.filter((href) => pathname === href || pathname.startsWith(`${href}/`));
  return matches.sort((a, b) => b.length - a.length)[0];
}

export default function PanelNav({ label, groups }) {
  const pathname = usePathname();

  return <SidebarNav label={label} groups={groups} activeHref={findActiveHref(groups, pathname)} />;
}
