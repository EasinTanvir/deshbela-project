import BannerAds from "@/components/pages/admin/BannerAds";

export const metadata = {
  title: "Banner ads",
  robots: { index: false },
};

export default function BannerAdsPage({ searchParams }) {
  return <BannerAds searchParams={searchParams} />;
}
