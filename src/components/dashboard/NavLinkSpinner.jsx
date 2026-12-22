"use client";

import { useLinkStatus } from "next/link";
import { LoaderCircle } from "lucide-react";

export default function NavLinkSpinner() {
  const { pending } = useLinkStatus();
  if (!pending) return null;

  return <LoaderCircle className="ml-auto h-4 w-4 shrink-0 animate-spin text-muted motion-reduce:animate-none" aria-hidden="true" />;
}
