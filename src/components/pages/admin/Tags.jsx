import AdminShell from "@/components/pages/admin/AdminShell";
import TagManager from "@/components/pages/admin/TagManager";

export default function Tags({ searchParams }) {
  return (
    <AdminShell title="Tags" href="/admin/tags">
      <TagManager searchParams={searchParams} />
    </AdminShell>
  );
}
