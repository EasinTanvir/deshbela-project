import { Suspense } from "react";
import Container from "@/components/common/Container";
import AdminHeader from "@/components/pages/admin/AdminHeader";
import AdminMenu from "@/components/pages/admin/AdminMenu";

export default function AdminShell({ children }) {
  return (
    <Container className="mt-6">
      <Suspense fallback={<div className="h-20 border-b-2 border-ink" />}>
        <AdminHeader />
      </Suspense>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-0">
        <aside className="lg:col-span-3 lg:border-r lg:border-line lg:pr-8">
          <Suspense fallback={<p className="text-sm text-muted">Loading menu...</p>}>
            <AdminMenu />
          </Suspense>
        </aside>
        <div className="min-w-0 lg:col-span-9 lg:pl-8">
          <Suspense fallback={<p className="text-muted">Loading...</p>}>{children}</Suspense>
        </div>
      </div>
    </Container>
  );
}
