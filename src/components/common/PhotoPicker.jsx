"use client";

import { useState } from "react";
import MediaImage from "@/components/common/MediaImage";
import PhotoUploader from "@/components/common/PhotoUploader";

export default function PhotoPicker({ photos: initialPhotos, selectedId, error, uploadAction }) {
  const [photos, setPhotos] = useState(initialPhotos);
  const [selected, setSelected] = useState(selectedId || "");

  function handleSaved(photo) {
    setPhotos((current) => [photo, ...current]);
    setSelected(photo.id);
  }

  return (
    <fieldset aria-describedby={error ? "article-photoId-error" : undefined}>
      <legend className="mb-1 text-sm font-semibold text-ink">
        Photo <span className="text-brand">*</span>
      </legend>
      <p className="mb-3 text-xs text-muted">Every story needs a cover photo. Upload a new one or choose one you uploaded before.</p>

      <div className="mb-4 border border-line bg-surface p-3">
        <p className="mb-3 text-sm font-semibold text-ink">Upload a new photo</p>
        <PhotoUploader saveAction={uploadAction} onSaved={handleSaved} />
      </div>

      {photos.length === 0 ? (
        <p className="text-sm text-muted">No photos yet. Upload one above.</p>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {photos.map((photo) => (
            <li key={photo.id}>
              <label className="block cursor-pointer border border-line p-1 has-[:checked]:border-2 has-[:checked]:border-ink">
                <input
                  type="radio"
                  name="photoId"
                  value={photo.id}
                  checked={selected === photo.id}
                  onChange={() => setSelected(photo.id)}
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
