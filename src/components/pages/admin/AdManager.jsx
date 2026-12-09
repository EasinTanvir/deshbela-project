import SectionTitle from "@/components/common/SectionTitle";
import AdForm from "@/components/pages/admin/AdForm";
import AdList from "@/components/pages/admin/AdList";
import { getAdvertisements, getBannerPlacements } from "@/lib/adData";
import { requireAdmin } from "@/lib/currentUser";

export default async function AdManager() {
  await requireAdmin();
  const [ads, placements] = await Promise.all([getAdvertisements(), getBannerPlacements()]);

  return (
    <div className="space-y-10">
      <section>
        <SectionTitle title={`Ads (${ads.length})`} />
        <AdList ads={ads} />
      </section>

      <section className="max-w-2xl">
        <SectionTitle title="Add an ad" />
        <AdForm placements={placements} />
      </section>
    </div>
  );
}
