import Link from "next/link";
import { Suspense } from "react";
import DashboardLoading from "@/components/dashboard/DashboardLoading";
import DashboardFrame from "@/components/dashboard/DashboardFrame";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import SiteLogo from "@/components/common/SiteLogo";
import TodayDate from "@/components/common/TodayDate";
import AccountLinks from "@/components/layout/AccountLinks";
import LoginLinks from "@/components/layout/LoginLinks";
import { getSiteConfig } from "@/lib/siteData";

export default async function DashboardShell({ panelLabel, menu, children }) {
  const site = await getSiteConfig();

  return (
    <DashboardFrame
      brand={
        <Link href="/" className="flex items-center">
          <SiteLogo
            site={site}
            imageClass="h-9 max-w-32"
            textClass="font-[family-name:var(--font-playfair)] text-xl font-black uppercase tracking-tight text-ink"
          />
        </Link>
      }
      dateline={
        <p className="flex items-center gap-2 text-muted">
          <span className="font-semibold text-ink">{panelLabel}</span>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-muted/50" />
          <TodayDate />
        </p>
      }
      sidebar={
        <DashboardSidebar site={site} panelLabel={panelLabel}>
          {menu}
        </DashboardSidebar>
      }
      actions={
        <Suspense fallback={<LoginLinks />}>
          <AccountLinks />
        </Suspense>
      }
    >
      <Suspense fallback={<DashboardLoading />}>{children}</Suspense>
    </DashboardFrame>
  );
}
