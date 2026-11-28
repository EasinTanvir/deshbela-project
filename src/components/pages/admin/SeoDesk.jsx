import SeoForm from "@/components/pages/admin/SeoForm";
import { requireAdmin } from "@/lib/currentUser";
import { getSeoSettings } from "@/lib/siteSettingsData";

export default async function SeoDesk() {
  await requireAdmin();
  const settings = await getSeoSettings();

  return (
    <div className="max-w-2xl">
      <p className="mb-6 text-sm text-muted">
        Every article and page also has its own meta title and description, set in its edit form.
      </p>
      <SeoForm settings={settings} />
    </div>
  );
}
