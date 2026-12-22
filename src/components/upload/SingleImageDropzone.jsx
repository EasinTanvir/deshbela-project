"use client";

import Image from "next/image";
import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { ImageIcon, Trash2Icon } from "lucide-react";
import ProgressBar from "@/components/upload/ProgressBar";
import { useUploader } from "@/components/upload/UploaderProvider";

const ACCEPT = { "image/jpeg": [], "image/png": [], "image/webp": [] };

function formatFileSize(bytes) {
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${Number((bytes / (1024 * 1024)).toFixed(1))} MB`;
}

function rejectionMessage(rejections, maxSize) {
  const code = rejections[0]?.errors[0]?.code;
  if (code === "file-too-large") return `The photo is too big. Please choose one under ${formatFileSize(maxSize)}.`;
  if (code === "file-invalid-type") return "Please upload a JPG, PNG or WebP photo.";
  return "This file can not be used. Please choose another photo.";
}

export default function SingleImageDropzone({ maxSize, disabled }) {
  const { fileStates, replaceFile, removeFile } = useUploader();
  const [error, setError] = useState("");
  const fileState = fileStates[0];
  const isBusy = fileState?.status === "UPLOADING" || fileState?.status === "COMPLETE";

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: ACCEPT,
    maxSize,
    multiple: false,
    disabled: disabled || isBusy,
    onDrop: (accepted, rejected) => {
      if (rejected.length > 0) return setError(rejectionMessage(rejected, maxSize));
      setError("");
      if (accepted[0]) replaceFile(accepted[0]);
    },
  });

  return (
    <div className="space-y-2">
      <div
        {...getRootProps({
          "aria-label": fileState ? "Drop a photo to replace this one" : "Upload a photo",
          className: `relative flex cursor-pointer flex-col items-center justify-center gap-2 border border-dashed bg-paper px-4 py-6 text-center text-sm outline-none focus-visible:border-ink ${
            isDragActive ? "border-brand bg-surface" : "border-line hover:border-ink"
          } ${disabled || isBusy ? "cursor-default opacity-80" : ""}`,
        })}
      >
        <input {...getInputProps()} />
        {fileState ? (
          <div className="flex w-full items-center gap-3 text-left">
            <Image
              src={fileState.preview}
              alt="Preview of the chosen photo"
              width={112}
              height={80}
              unoptimized
              className="h-20 w-28 shrink-0 border border-line object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold text-ink">{fileState.file.name}</p>
              <p className="text-xs text-muted">{formatFileSize(fileState.file.size)}</p>
              {fileState.status === "PENDING" && <p className="mt-1 text-xs text-muted">Drop or click to choose another photo.</p>}
            </div>
            {!isBusy && (
              <button
                type="button"
                aria-label="Remove this photo"
                onClick={(event) => {
                  event.stopPropagation();
                  removeFile(fileState.key);
                }}
                className="shrink-0 border border-line p-2 text-muted hover:border-ink hover:text-ink"
              >
                <Trash2Icon className="size-4" />
              </button>
            )}
          </div>
        ) : (
          <>
            <ImageIcon className="size-6 text-muted" aria-hidden="true" />
            <p className="font-semibold text-ink">{isDragActive ? "Drop the photo here" : "Drag and drop a photo here, or click to choose"}</p>
            <p className="text-xs text-muted">JPG, PNG or WebP, up to {formatFileSize(maxSize)}.</p>
          </>
        )}
      </div>

      {fileState?.status === "UPLOADING" && (
        <div className="space-y-1">
          <ProgressBar progress={fileState.progress} label={`Uploading ${fileState.file.name}`} />
          <p className="text-xs text-muted">Uploading... {Math.round(fileState.progress)}%</p>
        </div>
      )}
      {fileState?.status === "ERROR" && <p className="text-sm text-brand">{fileState.error}</p>}
      {error && <p className="text-sm text-brand">{error}</p>}
    </div>
  );
}
