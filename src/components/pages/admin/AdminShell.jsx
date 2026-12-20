import { Suspense } from "react";
import DashboardShell from "@/components/dashboard/DashboardShell";
import AdminChatbot from "@/components/chatbot/AdminChatbot";
import AdminHeader from "@/components/pages/admin/AdminHeader";
import AdminMenu from "@/components/pages/admin/AdminMenu";

export default function AdminShell({ children }) {
  return (
    <DashboardShell
      panelLabel="Admin panel"
      menu={
        <Suspense fallback={<p className="px-2 text-sm text-muted">Loading menu...</p>}>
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
