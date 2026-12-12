import SectionTitle from "@/components/common/SectionTitle";
import EpisodeAdminList from "@/components/pages/admin/EpisodeAdminList";
import EpisodeForm from "@/components/pages/admin/EpisodeForm";
import { requireEditor } from "@/lib/currentUser";
import { getEpisodeForAdmin, getEpisodesForAdmin } from "@/lib/podcastAdminData";

export default async function PodcastManager({ searchParams }) {
  await requireEditor();
  const params = await searchParams;
  const [episodes, editing] = await Promise.all([
    getEpisodesForAdmin(),
    typeof params.edit === "string" ? getEpisodeForAdmin(params.edit) : null,
  ]);

  return (
    <div className="space-y-10">
      <section className="max-w-2xl">
        <SectionTitle title={editing ? "Edit episode" : "Add an episode"} />
        <EpisodeForm key={editing ? editing.id : "new"} episode={editing} />
      </section>

      <section>
        <SectionTitle title={`Episodes (${episodes.length})`} />
        <EpisodeAdminList episodes={episodes} />
      </section>
    </div>
  );
}
