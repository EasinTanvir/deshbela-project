"use client";

import { useCallback, useState } from "react";
import toast from "react-hot-toast";
import PhotoUploadFields from "@/components/common/PhotoUploadFields";
import UploaderProvider from "@/components/upload/UploaderProvider";
import { useEdgeStore } from "@/lib/edgestore";

export default function PhotoUploadForm({ saveAction, onSaved, withCaption = false }) {
  const { edgestore } = useEdgeStore();
  const [altText, setAltText] = useState("");
  const [caption, setCaption] = useState("");
  const [round, setRound] = useState(0);

  const uploadFn = useCallback(
    ({ file, signal, onProgressChange }) =>
      edgestore.publicImages.upload({ file, signal, onProgressChange, options: { temporary: true } }),
    [edgestore],
  );

  async function savePhoto(fileState) {
    const formData = new FormData();
    formData.set("url", fileState.url);
    formData.set("altText", altText.trim());
    formData.set("caption", caption.trim());
    formData.set("sizeBytes", String(fileState.file.size));

    const result = await saveAction(formData);
    if (result.status !== "success") {
      toast.error(result.message || "The photo could not be saved.");
      setRound((current) => current + 1);
      return;
    }
    toast.success(result.message);
    setAltText("");
    setCaption("");
    setRound((current) => current + 1);
    onSaved?.(result.photo);
  }

  return (
    <UploaderProvider key={round} uploadFn={uploadFn} onUploadCompleted={savePhoto}>
      <PhotoUploadFields
        altText={altText}
        caption={caption}
        withCaption={withCaption}
        onAltTextChange={setAltText}
        onCaptionChange={setCaption}
      />
    </UploaderProvider>
  );
}
