import SectionTitle from "@/components/common/SectionTitle";
import AdForm from "@/components/pages/admin/AdForm";
import AdList from "@/components/pages/admin/AdList";
import AdminNotice from "@/components/pages/admin/AdminNotice";
import { getAdvertisements, getBannerPlacements } from "@/lib/adData";
import { requireAdmin } from "@/lib/currentUser";

const notices = {
  added: "The ad has been added. It runs between its first and last day.",
  paused: "The ad has been paused.",
  running: "The ad is running again.",
  deleted: "The ad has been removed.",
};

export default async function AdManager({ searchParams }) {
  await requireAdmin();
  const params = await searchParams;
  const [ads, placements] = await Promise.all([getAdvertisements(), getBannerPlacements()]);

  return (
    <div className="space-y-10">
      <AdminNotice message={notices[params.saved]} />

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
