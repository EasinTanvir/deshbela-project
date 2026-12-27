import Link from "next/link";
import SectionTitle from "@/components/common/SectionTitle";
import NewUserForm from "@/components/pages/admin/NewUserForm";
import UserAccessRow from "@/components/pages/admin/UserAccessRow";
import UserTaskBadge from "@/components/pages/admin/UserTaskBadge";
import UserTools from "@/components/pages/admin/UserTools";
import { requireAdmin } from "@/lib/currentUser";
import { getRoles, getUsersForAdmin } from "@/lib/userAdminData";
import { getActiveSubscriberIds } from "@/lib/subscription/subscriptionData";
import { getTaskCounts } from "@/lib/taskData";

export default async function UserManager({ searchParams }) {
  const admin = await requireAdmin();
  const params = await searchParams;
  const [users, roles, subscriberIds, taskCounts] = await Promise.all([getUsersForAdmin(), getRoles(), getActiveSubscriberIds(), getTaskCounts()]);

  const activeRoleId = roles.some((role) => role.id === params.role) ? params.role : null;
  const shown = activeRoleId ? users.filter((user) => user.roleId === activeRoleId) : users;
  const filters = [{ id: null, name: "All", count: users.length }].concat(
    roles.map((role) => ({ ...role, count: users.filter((user) => user.roleId === role.id).length })),
  );

  return (
    <div className="space-y-6">
      <section className="max-w-2xl">
        <SectionTitle title="Add a user" />
        <NewUserForm roles={roles} />
      </section>

      <p className="text-sm text-muted">
        Blocked users can not log in.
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
          <UserAccessRow
            key={user.id}
            user={user}
            roles={roles}
            isSelf={user.id === admin.id}
            isSubscriber={subscriberIds.has(user.id)}
            badge={user.roleId === "role-editor" ? <UserTaskBadge userId={user.id} count={taskCounts.get(user.id) || 0} /> : null}
            tools={<UserTools user={user} />}
          />
        ))}
      </ul>
    </div>
  );
}
