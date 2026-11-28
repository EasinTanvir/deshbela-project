import SiteSettings from "@/components/pages/admin/SiteSettings";

export const metadata = {
  title: "Site settings",
  robots: { index: false },
};

export default function SiteSettingsPage() {
  return <SiteSettings />;
}
