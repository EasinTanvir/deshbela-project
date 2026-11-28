import SectionTitle from "@/components/common/SectionTitle";
import AdminNotice from "@/components/pages/admin/AdminNotice";
import ReporterProfileEditor from "@/components/pages/admin/ReporterProfileEditor";
import ReporterProfileList from "@/components/pages/admin/ReporterProfileList";
import { requireAdmin } from "@/lib/currentUser";
import { getProfileForAdmin, getReporterProfiles, getReportersWithoutProfile } from "@/lib/reporterAdminData";

const notices = {
  added: "The reporter profile has been created.",
  updated: "The reporter profile has been saved.",
};

export default async function ReporterManager({ searchParams }) {
  await requireAdmin();
  const params = await searchParams;
  const [profiles, withoutProfile, editing] = await Promise.all([
    getReporterProfiles(),
    getReportersWithoutProfile(),
    typeof params.edit === "string" ? getProfileForAdmin(params.edit) : null,
  ]);

  return (
    <div className="space-y-10">
      <AdminNotice message={notices[params.saved]} />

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
