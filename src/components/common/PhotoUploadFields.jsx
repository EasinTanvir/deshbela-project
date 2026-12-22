"use client";

import SingleImageDropzone from "@/components/upload/SingleImageDropzone";
import { useUploader } from "@/components/upload/UploaderProvider";

const MAX_BYTES = 2 * 1024 * 1024;
const inputClass = "w-full border border-line bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-ink";

function buttonLabel(status) {
  if (status === "UPLOADING") return "Uploading...";
  if (status === "COMPLETE") return "Saving...";
  if (status === "ERROR") return "Try again";
  return "Upload photo";
}

export default function PhotoUploadFields({ altText, caption, withCaption, onAltTextChange, onCaptionChange }) {
  const { fileStates, uploadFiles, isUploading } = useUploader();
  const status = fileStates[0]?.status;
  const altLength = altText.trim().length;
  const altError = altLength > 0 && altLength < 5 ? "Please describe what the photo shows." : "";
  const canUpload = (status === "PENDING" || status === "ERROR") && altLength >= 5 && altLength <= 150 && caption.length <= 200;

  return (
    <div className="space-y-3">
      <SingleImageDropzone maxSize={MAX_BYTES} disabled={isUploading} />

      <div className={`grid gap-3 ${withCaption ? "sm:grid-cols-2" : ""}`}>
        <div>
          <label htmlFor="photo-alt-text" className="mb-1 block text-sm font-semibold text-ink">
            What does the photo show?
          </label>
          <input
            id="photo-alt-text"
            type="text"
            value={altText}
            maxLength={150}
            onChange={(event) => onAltTextChange(event.target.value)}
            onKeyDown={(event) => event.key === "Enter" && event.preventDefault()}
            className={inputClass}
          />
          {altError && <p className="mt-1 text-sm text-brand">{altError}</p>}
        </div>
        {withCaption && (
          <div>
            <label htmlFor="photo-caption" className="mb-1 block text-sm font-semibold text-ink">
              Caption (optional)
            </label>
            <input
              id="photo-caption"
              type="text"
              value={caption}
              maxLength={200}
              onChange={(event) => onCaptionChange(event.target.value)}
              onKeyDown={(event) => event.key === "Enter" && event.preventDefault()}
              className={inputClass}
            />
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={uploadFiles}
        disabled={!canUpload}
        className="bg-brand px-5 py-2 text-sm font-semibold text-paper hover:bg-brand-dark disabled:opacity-50"
      >
        {buttonLabel(status)}
      </button>
    </div>
  );
}
