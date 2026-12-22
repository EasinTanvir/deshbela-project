"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";

const UploaderContext = createContext(null);

export function useUploader() {
  const context = useContext(UploaderContext);
  if (!context) throw new Error("useUploader must be used within an UploaderProvider");
  return context;
}

export default function UploaderProvider({ uploadFn, onUploadCompleted, children }) {
  const [fileStates, setFileStates] = useState([]);
  const controllers = useRef(new Map());

  const updateFileState = useCallback((key, changes) => {
    setFileStates((current) => current.map((item) => (item.key === key ? { ...item, ...changes } : item)));
  }, []);

  const replaceFile = useCallback((file) => {
    controllers.current.forEach((controller) => controller.abort());
    controllers.current.clear();
    setFileStates((current) => {
      current.forEach((item) => URL.revokeObjectURL(item.preview));
      const key = `${file.name}-${file.lastModified}-${file.size}`;
      return [{ key, file, preview: URL.createObjectURL(file), status: "PENDING", progress: 0 }];
    });
  }, []);

  const removeFile = useCallback((key) => {
    controllers.current.get(key)?.abort();
    controllers.current.delete(key);
    setFileStates((current) => {
      current.filter((item) => item.key === key).forEach((item) => URL.revokeObjectURL(item.preview));
      return current.filter((item) => item.key !== key);
    });
  }, []);

  const uploadFiles = useCallback(async () => {
    for (const fileState of fileStates) {
      if (fileState.status !== "PENDING" && fileState.status !== "ERROR") continue;
      const { key, file } = fileState;
      const controller = new AbortController();
      controllers.current.set(key, controller);
      updateFileState(key, { status: "UPLOADING", progress: 0, error: undefined });

      try {
        const result = await uploadFn({
          file,
          signal: controller.signal,
          onProgressChange: (progress) => {
            if (!controller.signal.aborted) updateFileState(key, { progress });
          },
        });
        await new Promise((resolve) => setTimeout(resolve, 400));
        if (controller.signal.aborted) return;
        updateFileState(key, { status: "COMPLETE", progress: 100, url: result.url });
        await onUploadCompleted?.({ ...fileState, url: result.url });
      } catch (error) {
        if (controller.signal.aborted) return;
        updateFileState(key, { status: "ERROR", error: error?.message || "Upload failed. Please try again." });
      } finally {
        controllers.current.delete(key);
      }
    }
  }, [fileStates, uploadFn, onUploadCompleted, updateFileState]);

  const reset = useCallback(() => setFileStates([]), []);

  const isUploading = fileStates.some((item) => item.status === "UPLOADING");

  return (
    <UploaderContext.Provider value={{ fileStates, replaceFile, removeFile, uploadFiles, reset, isUploading }}>
      {children}
    </UploaderContext.Provider>
  );
}
