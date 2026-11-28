import SeoDesk from "@/components/pages/admin/SeoDesk";

export const metadata = {
  title: "SEO settings",
  robots: { index: false },
};

export default function SeoSettingsPage() {
  return <SeoDesk />;
}
