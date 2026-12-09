import { changeUserAccess } from "@/actions/admin/userAccessActions";
import { formatDay } from "@/lib/formatDate";

const selectClass = "w-full border border-line bg-paper px-2 py-1.5 text-sm text-ink outline-none focus:border-ink";

export default function UserAccessRow({ user, roles, isSelf }) {
  return (
    <li className="grid gap-3 py-4 lg:grid-cols-12 lg:items-center lg:gap-4">
      <div className="min-w-0 lg:col-span-5">
        <p className="font-semibold text-ink">
          {user.name}
          {user.status === "BLOCKED" && (
            <span className="ml-2 text-xs font-semibold uppercase tracking-wide text-brand">Blocked</span>
          )}
        </p>
        <p className="truncate text-sm text-muted">{user.email}</p>
        <p className="text-xs text-muted">
          Joined <time dateTime={user.createdAt}>{formatDay(user.createdAt)}</time>
        </p>
      </div>

      {isSelf ? (
        <p className="text-sm text-muted lg:col-span-7">
          {user.roleName} · this is your own account, so it can not be changed here.
        </p>
      ) : (
        <form action={changeUserAccess} className="grid grid-cols-2 gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end lg:col-span-7">
          <input type="hidden" name="userId" value={user.id} />
          <div>
            <label htmlFor={`role-${user.id}`} className="mb-1 block text-xs font-semibold text-muted">
              Role
            </label>
            <select id={`role-${user.id}`} name="roleId" defaultValue={user.roleId} className={selectClass}>
              {roles.map((role) => (
                <option key={role.id} value={role.id}>
                  {role.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor={`status-${user.id}`} className="mb-1 block text-xs font-semibold text-muted">
              Account
            </label>
            <select id={`status-${user.id}`} name="status" defaultValue={user.status} className={selectClass}>
              <option value="ACTIVE">Active</option>
              <option value="BLOCKED">Blocked</option>
            </select>
          </div>
          <button
            type="submit"
            aria-label={`Save changes for ${user.name}`}
            className="col-span-2 border border-ink px-4 py-1.5 text-sm font-semibold text-ink hover:bg-surface sm:col-span-1"
          >
            Save
          </button>
        </form>
      )}
    </li>
  );
}
