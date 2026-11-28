import DashboardOverview from "@/components/pages/admin/DashboardOverview";

export const metadata = {
  title: "Admin dashboard",
  robots: { index: false },
};

export default function AdminPage() {
  return <DashboardOverview />;
}
