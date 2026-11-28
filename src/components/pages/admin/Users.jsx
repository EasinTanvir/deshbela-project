import AdminShell from "@/components/pages/admin/AdminShell";
import UserManager from "@/components/pages/admin/UserManager";

export default function Users({ searchParams }) {
  return (
    <AdminShell title="Users and roles" href="/admin/users">
      <UserManager searchParams={searchParams} />
    </AdminShell>
  );
}
