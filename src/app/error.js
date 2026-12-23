"use client";

import ErrorPage from "@/components/pages/error/ErrorPage";

export default function Error({ retry }) {
  return <ErrorPage retry={retry} />;
}
