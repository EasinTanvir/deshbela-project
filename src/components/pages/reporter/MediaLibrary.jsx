import { removeMedia, uploadMedia } from "@/actions/reporter/mediaActions";
import MediaGrid from "@/components/common/MediaGrid";
import PhotoUploader from "@/components/common/PhotoUploader";
import SectionTitle from "@/components/common/SectionTitle";
import { requireReporter } from "@/lib/currentUser";
import { getReporterMedia } from "@/lib/reporterData";

export default async function MediaLibrary() {
  const user = await requireReporter();
  const items = await getReporterMedia(user.id);

  return (
    <div className="space-y-10">
      <section className="max-w-2xl">
        <SectionTitle title="Upload a photo" />
        <PhotoUploader saveAction={uploadMedia} withCaption />
      </section>

      <section>
        <SectionTitle title={`My photos (${items.length})`} />
        <MediaGrid items={items} removeAction={removeMedia} />
      </section>
    </div>
  );
}
