import AdminShell from "@/components/pages/admin/AdminShell";
import MediaLibraryDesk from "@/components/pages/admin/MediaLibraryDesk";

export default function AdminMedia() {
  return (
    <AdminShell title="Media library" href="/admin/media">
      <MediaLibraryDesk />
    </AdminShell>
  );
}
