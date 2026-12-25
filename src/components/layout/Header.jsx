import Link from "next/link";
import { Suspense } from "react";
import Container from "@/components/common/Container";
import SiteLogo from "@/components/common/SiteLogo";
import TodayDate from "@/components/common/TodayDate";
import AccountLinks from "@/components/layout/AccountLinks";
import ActiveNavLinks from "@/components/layout/ActiveNavLinks";
import LiveLink from "@/components/layout/LiveLink";
import LiveStatusLink from "@/components/layout/LiveStatusLink";
import LoginLinks from "@/components/layout/LoginLinks";
import MobileMenu from "@/components/layout/MobileMenu";
import NavLinks from "@/components/layout/NavLinks";
import SearchPopup from "@/components/layout/SearchPopup";
import TranslateButton from "@/components/layout/TranslateButton";
import { getMainCategories, getSiteConfig } from "@/lib/siteData";

export default async function Header() {
  const [site, categories] = await Promise.all([getSiteConfig(), getMainCategories()]);

  return (
    <>
      <header className="bg-paper print:hidden">
        <div className="border-b border-line text-xs text-muted">
          <Container className="flex h-8 items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Suspense fallback={<LiveLink />}>
                <LiveStatusLink />
              </Suspense>
              <span className="hidden border-l border-line pl-4 sm:inline">
                <TodayDate />
              </span>
            </div>
            <div className="flex items-center gap-4">
              <TranslateButton />
              <Suspense fallback={<LoginLinks />}>
                <AccountLinks />
              </Suspense>
            </div>
          </Container>
        </div>

        <Container className="flex items-center justify-between py-3 lg:hidden">
          <Brand site={site} imageClass="h-12 max-w-40 sm:h-14 sm:max-w-52" />
          <div className="flex items-center gap-1">
            <SearchPopup />
            <MobileMenu site={site} categories={categories} extraLinks={site.extraNavLinks} />
          </div>
        </Container>
      </header>

      <nav aria-label="Main menu" className="sticky top-0 z-40 hidden border-b border-ink bg-paper lg:block print:hidden">
        <Container className="flex items-center gap-4">
          <Brand site={site} imageClass="h-12 max-w-40" />
          <div className="min-w-0 flex-1 overflow-x-auto [scrollbar-width:none]">
            <Suspense fallback={<NavLinks categories={categories} extraLinks={site.extraNavLinks} />}>
              <ActiveNavLinks categories={categories} extraLinks={site.extraNavLinks} />
            </Suspense>
          </div>
          <SearchPopup />
        </Container>
      </nav>
    </>
  );
}

function Brand({ site, imageClass }) {
  return (
    <Link href="/" className="flex shrink-0 items-center py-2">
      <SiteLogo
        site={site}
        imageClass={imageClass}
        preload
        textClass="font-serif text-2xl font-black uppercase leading-none tracking-tight text-ink"
      />
    </Link>
  );
}
