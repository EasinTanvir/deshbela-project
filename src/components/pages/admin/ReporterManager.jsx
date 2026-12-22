import SectionTitle from "@/components/common/SectionTitle";
import ReporterProfileEditor from "@/components/pages/admin/ReporterProfileEditor";
import ReporterProfileList from "@/components/pages/admin/ReporterProfileList";
import { requireAdmin } from "@/lib/currentUser";
import { getProfileForAdmin, getReporterProfiles, getReportersWithoutProfile } from "@/lib/reporterAdminData";
import { getActiveSubscriberIds } from "@/lib/subscription/subscriptionData";

function monetizePriority(profile) {
  if (profile.isSubscriber && profile.payAmount <= 0) return 0;
  return profile.isSubscriber ? 1 : 2;
}

export default async function ReporterManager({ searchParams }) {
  await requireAdmin();
  const params = await searchParams;
  const [allProfiles, withoutProfile, editing, subscriberIds] = await Promise.all([
    getReporterProfiles(),
    getReportersWithoutProfile(),
    typeof params.edit === "string" ? getProfileForAdmin(params.edit) : null,
    getActiveSubscriberIds(),
  ]);
  const profiles = allProfiles
    .map((profile) => ({ ...profile, isSubscriber: subscriberIds.has(profile.userId) }))
    .sort((a, b) => monetizePriority(a) - monetizePriority(b));

  return (
    <div className="space-y-10">
      <section className="max-w-2xl">
        <SectionTitle title={editing ? "Edit reporter profile" : "Create a reporter profile"} />
        <ReporterProfileEditor
          key={editing ? editing.id : "new"}
          profile={editing}
          reportersWithoutProfile={withoutProfile}
        />
      </section>

      <section>
        <SectionTitle title={`Reporters (${profiles.length})`} />
        <ReporterProfileList profiles={profiles} />
      </section>
    </div>
  );
}
