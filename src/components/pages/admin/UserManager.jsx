import Link from "next/link";
import AdminNotice from "@/components/pages/admin/AdminNotice";
import UserAccessRow from "@/components/pages/admin/UserAccessRow";
import { requireAdmin } from "@/lib/currentUser";
import { getRoles, getUsersForAdmin } from "@/lib/userAdminData";

const notices = {
  updated: "The account has been saved.",
  own: "You can not change your own role or block your own account.",
  invalid: "Please choose a role and account status from the lists.",
};

export default async function UserManager({ searchParams }) {
  const admin = await requireAdmin();
  const params = await searchParams;
  const [users, roles] = await Promise.all([getUsersForAdmin(), getRoles()]);

  const activeRoleId = roles.some((role) => role.id === params.role) ? params.role : null;
  const shown = activeRoleId ? users.filter((user) => user.roleId === activeRoleId) : users;
  const filters = [{ id: null, name: "All", count: users.length }].concat(
    roles.map((role) => ({ ...role, count: users.filter((user) => user.roleId === role.id).length })),
  );

  return (
    <div className="space-y-6">
      <AdminNotice message={notices[params.saved]} isWarning={params.saved === "own" || params.saved === "invalid"} />

      <p className="text-sm text-muted">
        Reporters, editors and administrators must enter a code sent by email when they log in. Blocked users can not
        log in.
      </p>

      <nav aria-label="Filter by role">
        <ul className="flex gap-1 overflow-x-auto border-b border-line">
          {filters.map((filter) => {
            const isActive = filter.id === activeRoleId;
            return (
              <li key={filter.name} className="shrink-0">
                <Link
                  href={filter.id ? `/admin/users?role=${filter.id}` : "/admin/users"}
                  aria-current={isActive ? "page" : undefined}
                  className={`block whitespace-nowrap px-3 py-2 text-sm ${
                    isActive ? "border-b-2 border-brand font-semibold text-brand" : "text-ink hover:underline"
                  }`}
                >
                  {filter.name} ({filter.count})
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <ul className="divide-y divide-line border-y border-line">
        {shown.map((user) => (
          <UserAccessRow key={user.id} user={user} roles={roles} isSelf={user.id === admin.id} />
        ))}
      </ul>
    </div>
  );
}
