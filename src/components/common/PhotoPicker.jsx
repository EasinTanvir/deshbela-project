import Link from "next/link";
import MediaImage from "@/components/common/MediaImage";

export default function PhotoPicker({ photos, selectedId, error, uploadHref, uploadLabel }) {
  return (
    <fieldset aria-describedby={error ? "article-photoId-error" : undefined}>
      <legend className="mb-1 text-sm font-semibold text-ink">Photo</legend>
      {photos.length === 0 ? (
        <p className="text-sm text-muted">
          There are no photos yet.{" "}
          <Link href={uploadHref} className="font-semibold text-brand hover:underline">
            {uploadLabel}
          </Link>
          .
        </p>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <li>
            <label className="flex aspect-[4/3] cursor-pointer items-center justify-center border border-line text-sm text-muted has-[:checked]:border-2 has-[:checked]:border-ink">
              <input type="radio" name="photoId" value="" defaultChecked={!selectedId} className="sr-only" />
              No photo
            </label>
          </li>
          {photos.map((photo) => (
            <li key={photo.id}>
              <label className="block cursor-pointer border border-line p-1 has-[:checked]:border-2 has-[:checked]:border-ink">
                <input
                  type="radio"
                  name="photoId"
                  value={photo.id}
                  defaultChecked={selectedId === photo.id}
                  className="sr-only"
                />
                <span className="relative block aspect-[4/3] bg-surface">
                  <MediaImage file={photo.file} alt={photo.altText} sizes="200px" />
                </span>
                <span className="mt-1 block truncate text-xs text-muted">{photo.altText}</span>
              </label>
            </li>
          ))}
        </ul>
      )}
      {error && (
        <p id="article-photoId-error" className="mt-1 text-sm text-brand">
          {error}
        </p>
      )}
    </fieldset>
  );
}
