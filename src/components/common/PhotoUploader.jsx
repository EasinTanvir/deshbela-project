"use client";

import PhotoUploadForm from "@/components/common/PhotoUploadForm";
import { EdgeStoreProvider } from "@/lib/edgestore";

export default function PhotoUploader(props) {
  return (
    <EdgeStoreProvider>
      <PhotoUploadForm {...props} />
    </EdgeStoreProvider>
  );
}
