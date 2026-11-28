"use client";

import { usePathname } from "next/navigation";
import Breadcrumb from "@/components/common/Breadcrumb";
import { adminPageFor } from "@/lib/adminPages";

export default function AdminHeader() {
  const pathname = usePathname();
  const page = adminPageFor(pathname);

  const breadcrumbItems = [{ label: "Admin panel", href: "/admin" }];
  if (page.parent) breadcrumbItems.push(page.parent);
  if (pathname !== "/admin") breadcrumbItems.push({ label: page.title, href: pathname });

  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <header className="mt-4 border-b-2 border-ink pb-3">
        <h1 className="font-serif text-4xl font-bold leading-tight text-ink">{page.title}</h1>
      </header>
    </>
  );
}
