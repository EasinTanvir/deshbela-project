import Link from "next/link";
import { notFound } from "next/navigation";
import ActionButton from "@/components/common/ActionButton";
import { removeTask } from "@/actions/admin/taskActions";
import TaskChecklist from "@/components/pages/adminTasks/TaskChecklist";
import TaskChecklistForm from "@/components/pages/adminTasks/TaskChecklistForm";
import TaskFeedbackForm from "@/components/pages/adminTasks/TaskFeedbackForm";
import TaskFormButton from "@/components/pages/adminTasks/TaskFormButton";
import TaskStatusBadge from "@/components/pages/adminTasks/TaskStatusBadge";
import { isAdmin, requireEditor } from "@/lib/currentUser";
import { formatDay } from "@/lib/formatDate";
import { getTask } from "@/lib/taskData";

const cardClass = "rounded-xl border border-line bg-paper p-5 shadow-sm";

export default async function TaskDetails({ taskId }) {
  const user = await requireEditor();
  const admin = isAdmin(user);
  const task = await getTask(taskId);
  if (!task || (!admin && task.editorId !== user.id)) notFound();

  const isOwnOpenTask = !admin && task.status === "OPEN";

  return (
    <div className="max-w-3xl space-y-6">
      <section className={cardClass}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold text-ink">{task.title}</h2>
            <p className="mt-1 text-sm text-muted">
              {admin ? `For ${task.editorName}` : `From ${task.creatorName}`} · Deadline{" "}
              <time dateTime={task.deadline} className="font-semibold text-ink">
                {formatDay(task.deadline)}
              </time>
            </p>
          </div>
          <TaskStatusBadge timing={task.timing} />
        </div>

        {task.description && <p className="mt-4 whitespace-pre-line leading-relaxed text-ink">{task.description}</p>}

        {admin && (
          <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
            <TaskFormButton
              task={task}
              className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-sm font-semibold text-ink hover:bg-desk"
            />
            <ActionButton
              action={removeTask}
              fields={{ taskId: task.id }}
              confirmText={`Delete the task "${task.title}"?`}
              className="rounded-lg border border-line px-3 py-1.5 text-sm font-semibold text-brand hover:bg-brand-soft"
            >
              Delete
            </ActionButton>
          </div>
        )}
      </section>

      <section className={cardClass}>
        <h3 className="mb-4 font-semibold text-ink">Points</h3>
        {isOwnOpenTask ? <TaskChecklistForm task={task} /> : <TaskChecklist items={task.items} />}
        {task.status === "OPEN" && admin && <p className="mt-4 text-sm text-muted">The editor has not sent this task yet.</p>}
      </section>

      {task.status === "SUBMITTED" && (
        <section className={cardClass}>
          <h3 className="font-semibold text-ink">Sent by {admin ? task.editorName : "you"}</h3>
          <p className="mt-1 text-sm text-muted">
            On <time dateTime={task.submittedAt}>{formatDay(task.submittedAt)}</time>
            {task.timing === "LATE" && <span className="font-semibold text-brand"> · after the deadline</span>}
          </p>
          <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-ink">{task.editorNote || "No note."}</p>
        </section>
      )}

      {task.status === "SUBMITTED" && (
        <section className={cardClass}>
          <h3 className="mb-3 font-semibold text-ink">Admin feedback</h3>
          {task.feedback && (
            <p className="mb-4 whitespace-pre-line rounded-lg bg-desk px-4 py-3 text-sm leading-relaxed text-ink">{task.feedback}</p>
          )}
          {admin ? <TaskFeedbackForm task={task} /> : !task.feedback && <p className="text-sm text-muted">No feedback yet.</p>}
        </section>
      )}

      <Link href="/admin/tasks" className="inline-block text-sm font-semibold text-primary hover:underline">
        Back to tasks
      </Link>
    </div>
  );
}
