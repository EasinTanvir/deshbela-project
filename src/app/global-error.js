"use client";

import "@/styles/globals.css";
import ErrorPage from "@/components/pages/error/ErrorPage";

export default function GlobalError({ retry }) {
  return (
    <html lang="en">
      <body className="bg-paper text-ink">
        <title>Something went wrong | DESHBELA</title>
        <ErrorPage retry={retry} />
      </body>
    </html>
  );
}
