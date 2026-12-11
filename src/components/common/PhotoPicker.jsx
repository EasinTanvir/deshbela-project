"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import MediaImage from "@/components/common/MediaImage";

const MAX_BYTES = 2 * 1024 * 1024;
const TYPES = ["image/jpeg", "image/png", "image/webp"];

export default function PhotoPicker({ photos: initialPhotos, selectedId, error, uploadAction }) {
  const [photos, setPhotos] = useState(initialPhotos);
  const [selected, setSelected] = useState(selectedId || "");
  const [file, setFile] = useState(null);
  const [altText, setAltText] = useState("");
  const [fileError, setFileError] = useState("");
  const [uploading, setUploading] = useState(false);

  function handleFile(event) {
    const chosen = event.target.files[0] || null;
    setFile(chosen);
    if (!chosen) return setFileError("");
    if (!TYPES.includes(chosen.type)) return setFileError("Please upload a JPG, PNG or WebP photo.");
    if (chosen.size > MAX_BYTES) return setFileError("The photo is too big. Please choose one under 2 MB.");
    setFileError("");
  }

  const altError = altText.trim().length > 0 && altText.trim().length < 5 ? "Please describe what the photo shows." : "";
  const canUpload = file && !fileError && altText.trim().length >= 5 && !altError && !uploading;

  async function handleUpload() {
    const formData = new FormData();
    formData.set("file", file);
    formData.set("altText", altText.trim());
    setUploading(true);
    try {
      const result = await uploadAction(formData);
      if (result.status === "error") {
        toast.error(result.message || "The photo could not be uploaded.");
        return;
      }
      setPhotos((current) => [result.photo, ...current]);
      setSelected(result.photo.id);
      setFile(null);
      setAltText("");
      document.getElementById("photo-upload-file").value = "";
      toast.success(result.message);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <fieldset aria-describedby={error ? "article-photoId-error" : undefined}>
      <legend className="mb-1 text-sm font-semibold text-ink">Photo</legend>

      <div className="mb-4 space-y-3 border border-line bg-surface p-3">
        <p className="text-sm font-semibold text-ink">Upload a new photo</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <input
              id="photo-upload-file"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFile}
              className="w-full border border-line bg-paper px-3 py-2 text-sm text-ink file:mr-3 file:border-0 file:bg-surface file:px-3 file:py-1 file:text-sm file:font-semibold file:text-ink"
            />
            {fileError && <p className="mt-1 text-sm text-brand">{fileError}</p>}
          </div>
          <div>
            <input
              type="text"
              value={altText}
              onChange={(event) => setAltText(event.target.value)}
              placeholder="What does the photo show?"
              className="w-full border border-line bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-ink"
            />
            {altError && <p className="mt-1 text-sm text-brand">{altError}</p>}
          </div>
        </div>
        <button
          type="button"
          onClick={handleUpload}
          disabled={!canUpload}
          className="border border-ink px-4 py-2 text-sm font-semibold text-ink hover:bg-paper disabled:opacity-50"
        >
          {uploading ? "Uploading..." : "Upload photo"}
        </button>
      </div>

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <li>
          <label className="flex aspect-[4/3] cursor-pointer items-center justify-center border border-line text-sm text-muted has-[:checked]:border-2 has-[:checked]:border-ink">
            <input
              type="radio"
              name="photoId"
              value=""
              checked={selected === ""}
              onChange={() => setSelected("")}
              className="sr-only"
            />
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
      {error && (
        <p id="article-photoId-error" className="mt-1 text-sm text-brand">
          {error}
        </p>
      )}
    </fieldset>
  );
}
