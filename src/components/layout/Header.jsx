import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import Container from "@/components/common/Container";
import TodayDate from "@/components/common/TodayDate";
import AccountLinks from "@/components/layout/AccountLinks";
import ActiveNavLinks from "@/components/layout/ActiveNavLinks";
import LiveLink from "@/components/layout/LiveLink";
import LiveStatusLink from "@/components/layout/LiveStatusLink";
import LoginLinks from "@/components/layout/LoginLinks";
import MobileMenu from "@/components/layout/MobileMenu";
import NavLinks from "@/components/layout/NavLinks";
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

        <Container className="relative flex items-center justify-between py-4 lg:justify-center lg:py-7">
          <Link href="/" className="flex min-w-0 items-center gap-3 sm:gap-4 lg:gap-6">
            {site.logoUrl && (
              <Image
                src={site.logoUrl}
                alt=""
                width={240}
                height={90}
                preload
                className="h-9 w-auto max-w-28 object-contain mix-blend-multiply sm:h-12 sm:max-w-40 lg:h-24 lg:max-w-72"
              />
            )}
            <span className={site.logoUrl ? "min-w-0 border-l border-line pl-3 sm:pl-4 lg:pl-6" : "lg:text-center"}>
              <span className="block font-serif text-2xl font-black uppercase leading-none tracking-tight text-ink sm:text-4xl md:text-5xl lg:text-6xl">
                {site.name}
              </span>
              <span className={`mt-2 hidden items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-muted sm:flex ${site.logoUrl ? "" : "lg:justify-center"}`}>
                {!site.logoUrl && <span className="h-px w-8 bg-ink lg:w-16" />}
                {site.tagline}
                <span className="h-px w-8 bg-ink lg:w-16" />
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-1 lg:absolute lg:right-8 lg:top-1/2 lg:-translate-y-1/2">
            <Link
              href="/search"
              aria-label="Search news"
              className="flex h-10 items-center gap-2 px-2 text-sm font-semibold text-ink hover:text-brand"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-4-4" strokeLinecap="round" />
              </svg>
              <span className="hidden lg:inline">Search</span>
            </Link>
            <MobileMenu categories={categories} extraLinks={site.extraNavLinks} />
          </div>
        </Container>
      </header>

      <nav aria-label="Main menu" className="sticky top-0 z-40 hidden border-y border-ink bg-paper lg:block print:hidden">
        <Container>
          <Suspense fallback={<NavLinks categories={categories} extraLinks={site.extraNavLinks} />}>
            <ActiveNavLinks categories={categories} extraLinks={site.extraNavLinks} />
          </Suspense>
        </Container>
      </nav>
    </>
  );
}
