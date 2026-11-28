import AdminDashboard from "@/components/pages/admin/AdminDashboard";

export const metadata = {
  title: "Admin dashboard",
  robots: { index: false },
};

export default function AdminPage() {
  return <AdminDashboard />;
}
