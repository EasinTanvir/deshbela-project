import SettingsDesk from "@/components/pages/admin/SettingsDesk";

export const metadata = {
  title: "Site settings",
  robots: { index: false },
};

export default function SiteSettingsPage() {
  return <SettingsDesk />;
}
