import { removeLibraryMedia, uploadLibraryMedia } from "@/actions/admin/mediaLibraryActions";
import MediaGrid from "@/components/common/MediaGrid";
import PhotoUploader from "@/components/common/PhotoUploader";
import SectionTitle from "@/components/common/SectionTitle";
import { requireEditor } from "@/lib/currentUser";
import { getMediaLibrary } from "@/lib/mediaLibraryData";

export default async function MediaLibraryDesk() {
  await requireEditor();
  const items = await getMediaLibrary();

  return (
    <div className="space-y-10">
      <section className="max-w-2xl">
        <SectionTitle title="Upload a photo" />
        <PhotoUploader saveAction={uploadLibraryMedia} withCaption />
      </section>

      <section>
        <SectionTitle title={`All photos (${items.length})`} />
        <p className="mb-4 text-sm text-muted">
          Photos uploaded by every reporter and editor. A photo used in an article or gallery can not be deleted.
        </p>
        <MediaGrid items={items} removeAction={removeLibraryMedia} />
      </section>
    </div>
  );
}
