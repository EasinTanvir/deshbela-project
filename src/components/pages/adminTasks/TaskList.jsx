import Link from "next/link";
import TaskStatusBadge from "@/components/pages/adminTasks/TaskStatusBadge";
import { formatDay } from "@/lib/formatDate";

export default function TaskList({ tasks, showEditor }) {
  if (tasks.length === 0) {
    return <p className="rounded-xl border border-line bg-paper px-4 py-8 text-center text-sm text-muted">No tasks yet.</p>;
  }

  return (
    <ul className="divide-y divide-line rounded-xl border border-line bg-paper shadow-sm">
      {tasks.map((task) => (
        <li key={task.id}>
          <Link href={`/admin/tasks/${task.id}`} className="grid gap-2 px-4 py-3 hover:bg-desk sm:grid-cols-12 sm:items-center sm:gap-4">
            <div className="min-w-0 sm:col-span-6">
              <p className="truncate font-semibold text-ink">{task.title}</p>
              <p className="text-xs text-muted">
                {showEditor ? `For ${task.editorName}` : `From ${task.creatorName}`}
                {task.feedback && " · Feedback given"}
              </p>
            </div>
            <p className="text-xs text-muted sm:col-span-3">
              Deadline <time dateTime={task.deadline}>{formatDay(task.deadline)}</time>
              <span className="block">
                {task.doneCount} of {task.items.length} points done
              </span>
            </p>
            <div className="sm:col-span-3 sm:text-right">
              <TaskStatusBadge timing={task.timing} />
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
