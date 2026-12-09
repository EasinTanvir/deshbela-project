"use client";

import { Toaster } from "react-hot-toast";

export default function AppToaster() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 4000,
        style: { borderRadius: "0", border: "1px solid var(--color-line)", color: "var(--color-ink)" },
      }}
    />
  );
}
