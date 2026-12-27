"use client";

import { useState } from "react";
import { changeUserAccess } from "@/actions/admin/userAccessActions";
import ActionButton from "@/components/common/ActionButton";
import SubscriberBadge from "@/components/subscription/SubscriberBadge";
import { formatDay } from "@/lib/formatDate";

const selectClass = "w-full border border-line bg-paper px-2 py-1.5 text-sm text-ink outline-none focus:border-ink";

export default function UserAccessRow({ user, roles, isSelf, isSubscriber = false, badge = null, tools = null }) {
  const [roleId, setRoleId] = useState(user.roleId);
  const [status, setStatus] = useState(user.status);

  return (
    <li className="grid gap-3 py-4 lg:grid-cols-12 lg:items-center lg:gap-4">
      <div className="min-w-0 lg:col-span-5">
        <p className="font-semibold text-ink">
          {user.name}
          {isSubscriber && <SubscriberBadge className="ml-2 align-middle" />}
          {badge}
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
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end lg:col-span-7">
          <div>
            <label htmlFor={`role-${user.id}`} className="mb-1 block text-xs font-semibold text-muted">
              Role
            </label>
            <select
              id={`role-${user.id}`}
              value={roleId}
              onChange={(event) => setRoleId(event.target.value)}
              className={selectClass}
            >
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
            <select
              id={`status-${user.id}`}
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className={selectClass}
            >
              <option value="ACTIVE">Active</option>
              <option value="BLOCKED">Blocked</option>
            </select>
          </div>
          <div className="col-span-2 flex flex-wrap gap-2 sm:col-span-1">
            <ActionButton
              action={changeUserAccess}
              fields={{ userId: user.id, roleId, status }}
              label={`Save changes for ${user.name}`}
              className="border border-ink px-4 py-1.5 text-sm font-semibold text-ink hover:bg-surface"
            >
              Save
            </ActionButton>
            {tools}
          </div>
        </div>
      )}
    </li>
  );
}
