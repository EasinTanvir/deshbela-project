import Link from "next/link";
import { Suspense } from "react";
import DashboardFrame from "@/components/dashboard/DashboardFrame";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import AccountLinks from "@/components/layout/AccountLinks";
import LoginLinks from "@/components/layout/LoginLinks";
import { getSiteConfig } from "@/lib/siteData";

export default async function DashboardShell({ panelLabel, menu, children }) {
  const site = await getSiteConfig();

  return (
    <DashboardFrame
      brand={
        <Link href="/" className="font-serif text-lg font-black uppercase tracking-tight text-ink">
          {site.name}
        </Link>
      }
      sidebar={
        <DashboardSidebar siteName={site.name} panelLabel={panelLabel}>
          {menu}
        </DashboardSidebar>
      }
      actions={
        <Suspense fallback={<LoginLinks />}>
          <AccountLinks />
        </Suspense>
      }
    >
      <Suspense fallback={<p className="text-muted">Loading...</p>}>{children}</Suspense>
    </DashboardFrame>
  );
}
