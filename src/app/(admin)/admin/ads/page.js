import AdManager from "@/components/pages/admin/AdManager";

export const metadata = {
  title: "Banner ads",
  robots: { index: false },
};

export default function BannerAdsPage({ searchParams }) {
  return <AdManager searchParams={searchParams} />;
}
