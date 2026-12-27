import { notFound } from "next/navigation";
// import AdManager from "@/components/pages/admin/AdManager";

export const metadata = {
  title: "Banner ads",
  robots: { index: false },
};

export default function BannerAdsPage() {
  notFound();
  // return <AdManager />;
}
