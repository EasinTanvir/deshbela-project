import SectionTitle from "@/components/common/SectionTitle";
import AdminNotice from "@/components/pages/admin/AdminNotice";
import PageEditor from "@/components/pages/admin/PageEditor";
import PageList from "@/components/pages/admin/PageList";
import { requireAdmin } from "@/lib/currentUser";
import { getPageForEdit, getPagesForAdmin } from "@/lib/pageAdminData";

export default async function PageManager({ searchParams }) {
  await requireAdmin();
  const params = await searchParams;
  const [pages, editing] = await Promise.all([
    getPagesForAdmin(),
    typeof params.edit === "string" ? getPageForEdit(params.edit) : null,
  ]);

  return (
    <div className="space-y-10">
      <AdminNotice message={params.saved === "updated" ? "The page has been saved and is live on the site." : null} />

      {editing && (
        <section className="max-w-3xl">
          <SectionTitle title={`Edit ${editing.title}`} />
          <PageEditor key={editing.id} page={editing} />
        </section>
      )}

      <section>
        <SectionTitle title="Website pages" />
        <p className="mb-4 text-sm text-muted">These pages are linked in the footer of every page.</p>
        <PageList pages={pages} editingId={editing ? editing.id : null} />
      </section>
    </div>
  );
}
