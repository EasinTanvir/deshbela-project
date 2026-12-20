"use client";

import { usePathname } from "next/navigation";

const DASHBOARD_ROOTS = ["/admin", "/reporter", "/account"];

export default function SiteChrome({ header, footer, chatbot, children }) {
  const pathname = usePathname();
  const isDashboard = DASHBOARD_ROOTS.some((root) => pathname === root || pathname.startsWith(`${root}/`));

  if (isDashboard) return <main className="flex-1">{children}</main>;

  return (
    <>
      {header}
      <main className="flex-1">{children}</main>
      {footer}
      {chatbot}
    </>
  );
}
