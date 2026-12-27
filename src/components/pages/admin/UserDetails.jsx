import Link from "next/link";
import { notFound } from "next/navigation";
import EmailReporterButton from "@/components/pages/admin/EmailReporterButton";
import EditorTasks from "@/components/pages/adminTasks/EditorTasks";
import { requireAdmin } from "@/lib/currentUser";
import { formatDay } from "@/lib/formatDate";
import { getUserForAdmin } from "@/lib/userAdminData";

export default async function UserDetails({ userId }) {
  await requireAdmin();
  const user = await getUserForAdmin(userId);
  if (!user) notFound();

  return (
    <div className="max-w-4xl space-y-6">
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line bg-paper p-5 shadow-sm">
        <div className="min-w-0">
          <h2 className="text-xl font-semibold text-ink">{user.name}</h2>
          <p className="truncate text-sm text-muted">{user.email}</p>
          <p className="mt-1 text-xs text-muted">
            {user.roleName} · Joined <time dateTime={user.createdAt}>{formatDay(user.createdAt)}</time>
            {user.status === "BLOCKED" && <span className="font-semibold text-brand"> · Blocked</span>}
          </p>
        </div>
        {user.roleId === "role-reporter" && <EmailReporterButton user={user} />}
      </section>

      {user.roleId === "role-editor" ? (
        <EditorTasks editor={user} />
      ) : (
        <p className="text-sm text-muted">Tasks can be given to editors only.</p>
      )}

      <Link href="/admin/users" className="inline-block text-sm font-semibold text-primary hover:underline">
        Back to users
      </Link>
    </div>
  );
}
