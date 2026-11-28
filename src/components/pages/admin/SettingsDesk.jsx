import SiteSettingsForm from "@/components/pages/admin/SiteSettingsForm";
import { requireAdmin } from "@/lib/currentUser";
import { getSiteSettings } from "@/lib/siteSettingsData";

export default async function SettingsDesk() {
  await requireAdmin();
  const settings = await getSiteSettings();

  return (
    <div className="max-w-2xl">
      <SiteSettingsForm settings={settings} />
    </div>
  );
}
