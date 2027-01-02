import { Suspense } from "react";
import DashboardShell from "@/components/dashboard/DashboardShell";
import AdminChatbot from "@/components/chatbot/AdminChatbot";
import AdminHeader from "@/components/pages/admin/AdminHeader";
import AdminMenu from "@/components/pages/admin/AdminMenu";
import AdminPanelLabel from "@/components/pages/admin/AdminPanelLabel";
import Skeleton from "@/components/common/Skeleton";

function MenuSkeleton() {
  return (
    <div className="space-y-3 px-3">
      {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
        <Skeleton key={item} className="h-5 w-full rounded" />
      ))}
    </div>
  );
}

export default function AdminShell({ children }) {
  return (
    <DashboardShell
      panelLabel={
        <Suspense fallback={null}>
          <AdminPanelLabel />
        </Suspense>
      }
      menu={
        <Suspense fallback={<MenuSkeleton />}>
          <AdminMenu />
        </Suspense>
      }
    >
      <Suspense fallback={<div className="mb-6 h-20 border-b border-line" />}>
        <AdminHeader />
      </Suspense>
      {children}
      <Suspense fallback={null}>
        <AdminChatbot />
      </Suspense>
    </DashboardShell>
  );
}
