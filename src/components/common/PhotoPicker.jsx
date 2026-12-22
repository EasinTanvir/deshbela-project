"use client";

import { useState, useTransition } from "react";
import { ImageIcon, ImagePlus, Images, LoaderCircle, X } from "lucide-react";
import toast from "react-hot-toast";
import { loadPhotoChoices } from "@/actions/common/photoChoiceActions";
import MediaImage from "@/components/common/MediaImage";
import PhotoUploader from "@/components/common/PhotoUploader";

const toggleClass =
  "inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-semibold aria-expanded:border-primary aria-expanded:bg-primary-soft aria-expanded:text-primary";

function PickerPanel({ title, onClose, children }) {
  return (
    <div className="mt-4 rounded-lg border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <p className="text-sm font-semibold text-ink">{title}</p>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-sm text-muted hover:bg-paper hover:text-ink"
        >
          <X className="h-4 w-4" aria-hidden="true" />
          Close
        </button>
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

export default function PhotoPicker({ initialPage, selectedPhoto, error, uploadAction }) {
  const [photos, setPhotos] = useState(initialPage.photos);
  const [hasMore, setHasMore] = useState(initialPage.hasMore);
  const [selected, setSelected] = useState(selectedPhoto || null);
  const [panel, setPanel] = useState(null);
  const [loading, startLoading] = useTransition();

  function choose(photo) {
    setSelected(photo);
    setPanel(null);
  }

  function handleSaved(photo) {
    setPhotos((current) => [photo, ...current]);
    choose(photo);
  }

  function togglePanel(name) {
    setPanel((current) => (current === name ? null : name));
  }

  function loadMore() {
    startLoading(async () => {
      const result = await loadPhotoChoices(photos.length);
      if (result.status !== "success") {
        toast.error(result.message);
        return;
      }
      setPhotos((current) => [...current, ...result.photos.filter((photo) => !current.some((item) => item.id === photo.id))]);
      setHasMore(result.hasMore);
    });
  }

  return (
    <div aria-describedby={error ? "article-photoId-error" : undefined}>
      <input type="hidden" name="photoId" value={selected ? selected.id : ""} />

      {selected ? (
        <div className="flex flex-col gap-4 rounded-lg border border-line p-3 sm:flex-row sm:items-center">
          <span className="relative block aspect-[16/10] w-full shrink-0 overflow-hidden rounded-md bg-surface sm:w-48">
            <MediaImage file={selected.file} alt={selected.altText} sizes="(min-width: 640px) 192px, 100vw" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-ink">Cover photo chosen</p>
            <p className="mt-1 line-clamp-2 text-sm text-muted">{selected.altText || "No description added."}</p>
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="mt-2 text-sm font-semibold text-muted underline-offset-2 hover:text-brand hover:underline"
            >
              Remove photo
            </button>
          </div>
        </div>
      ) : (
        <div
          className={`flex items-center gap-3 rounded-lg border border-dashed px-4 py-5 ${error ? "border-brand" : "border-line"}`}
        >
          <ImageIcon className="h-6 w-6 shrink-0 text-muted" strokeWidth={1.5} aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold text-ink">No cover photo yet</p>
            <p className="text-xs text-muted">Upload a new photo or pick one you used before.</p>
          </div>
        </div>
      )}

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          aria-expanded={panel === "upload"}
          onClick={() => togglePanel("upload")}
          className={`${toggleClass} border-line text-ink hover:bg-desk`}
        >
          <ImagePlus className="h-4 w-4" aria-hidden="true" />
          Upload new photo
        </button>
        <button
          type="button"
          aria-expanded={panel === "library"}
          onClick={() => togglePanel("library")}
          className={`${toggleClass} border-line text-ink hover:bg-desk`}
        >
          <Images className="h-4 w-4" aria-hidden="true" />
          Choose from library
        </button>
      </div>

      {panel === "upload" && (
        <PickerPanel title="Upload a new photo" onClose={() => setPanel(null)}>
          <PhotoUploader saveAction={uploadAction} onSaved={handleSaved} />
        </PickerPanel>
      )}

      {panel === "library" && (
        <PickerPanel title="Recent photos" onClose={() => setPanel(null)}>
          {photos.length === 0 ? (
            <p className="text-sm text-muted">No photos yet. Upload one first.</p>
          ) : (
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {photos.map((photo) => {
                const isChosen = selected && selected.id === photo.id;
                return (
                  <li key={photo.id}>
                    <button
                      type="button"
                      onClick={() => choose(photo)}
                      aria-pressed={Boolean(isChosen)}
                      className={`block w-full overflow-hidden rounded-md border-2 bg-paper text-left ${
                        isChosen ? "border-primary" : "border-transparent hover:border-line"
                      }`}
                    >
                      <span className="relative block aspect-[4/3] bg-surface">
                        <MediaImage file={photo.file} alt={photo.altText} sizes="(min-width: 640px) 180px, 45vw" />
                      </span>
                      <span className="block truncate px-2 py-1.5 text-xs text-muted">{photo.altText || "No description"}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          {hasMore && (
            <button
              type="button"
              onClick={loadMore}
              disabled={loading}
              className="mt-4 inline-flex items-center gap-2 rounded-lg border border-line bg-paper px-4 py-2 text-sm font-semibold text-ink hover:bg-desk disabled:opacity-60"
            >
              {loading && <LoaderCircle className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />}
              {loading ? "Loading..." : "Show more photos"}
            </button>
          )}
        </PickerPanel>
      )}

      {error && (
        <p id="article-photoId-error" className="mt-2 text-sm text-brand">
          {error}
        </p>
      )}
    </div>
  );
}
