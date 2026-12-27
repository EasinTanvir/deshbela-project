import { ListChecks } from "lucide-react";
import Link from "next/link";
import EmailReporterButton from "@/components/pages/admin/EmailReporterButton";
import TaskFormButton from "@/components/pages/adminTasks/TaskFormButton";

const buttonClass = "inline-flex items-center justify-center gap-1.5 border border-line px-3 py-1.5 text-sm font-semibold text-ink hover:bg-surface";

export default function UserTools({ user, taskCount }) {
  if (user.roleId === "role-reporter") return <EmailReporterButton user={user} />;
  if (user.roleId !== "role-editor") return null;

  return (
    <>
      <Link href={`/admin/tasks?editor=${user.id}`} className={buttonClass}>
        <ListChecks className="h-4 w-4" aria-hidden="true" />
        Tasks ({taskCount})
      </Link>
      <TaskFormButton editorId={user.id} editorName={user.name} className={buttonClass} />
    </>
  );
}
