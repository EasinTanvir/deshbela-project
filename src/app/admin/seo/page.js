import SeoSettings from "@/components/pages/admin/SeoSettings";

export const metadata = {
  title: "SEO settings",
  robots: { index: false },
};

export default function SeoSettingsPage() {
  return <SeoSettings />;
}
