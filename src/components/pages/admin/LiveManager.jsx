import SectionTitle from "@/components/common/SectionTitle";
import StreamAdminList from "@/components/pages/admin/StreamAdminList";
import StreamForm from "@/components/pages/admin/StreamForm";
import { requireEditor } from "@/lib/currentUser";
import { getStreamForAdmin, getStreamsForAdmin } from "@/lib/liveAdminData";

export default async function LiveManager({ searchParams }) {
  await requireEditor();
  const params = await searchParams;
  const [streams, editing] = await Promise.all([
    getStreamsForAdmin(),
    typeof params.edit === "string" ? getStreamForAdmin(params.edit) : null,
  ]);

  return (
    <div className="space-y-10">
      <section className="max-w-2xl">
        <SectionTitle title={editing ? "Edit stream" : "Go live with a link"} />
        <StreamForm key={editing ? editing.id : "new"} stream={editing} />
      </section>

      <section>
        <SectionTitle title={`Streams (${streams.length})`} />
        <StreamAdminList streams={streams} />
      </section>
    </div>
  );
}
