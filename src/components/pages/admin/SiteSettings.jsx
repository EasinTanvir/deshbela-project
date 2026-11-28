import AdminShell from "@/components/pages/admin/AdminShell";
import SettingsDesk from "@/components/pages/admin/SettingsDesk";

export default function SiteSettings() {
  return (
    <AdminShell title="Site settings" href="/admin/settings">
      <SettingsDesk />
    </AdminShell>
  );
}
