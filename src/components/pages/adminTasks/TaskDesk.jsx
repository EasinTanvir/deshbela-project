import TaskEditorFilter from "@/components/pages/adminTasks/TaskEditorFilter";
import TaskFormButton from "@/components/pages/adminTasks/TaskFormButton";
import TaskList from "@/components/pages/adminTasks/TaskList";
import { isAdmin, requireEditor } from "@/lib/currentUser";
import { getEditors, getTasks } from "@/lib/taskData";

export default async function TaskDesk({ searchParams }) {
  const user = await requireEditor();

  if (!isAdmin(user)) {
    const tasks = await getTasks({ editorId: user.id });
    return (
      <div className="space-y-4">
        <p className="text-sm text-muted">Tasks the admin gave you. Open a task, tick each point and send it before the deadline.</p>
        <TaskList tasks={tasks} showEditor={false} />
      </div>
    );
  }

  const params = await searchParams;
  const editors = await getEditors();
  const activeId = editors.some((editor) => editor.id === params.editor) ? params.editor : null;
  const tasks = await getTasks({ editorId: activeId });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">Give tasks to editors and check what they sent back.</p>
        <TaskFormButton
          editors={editors}
          editorId={activeId}
          editorName={activeId ? editors.find((editor) => editor.id === activeId).name : null}
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-paper hover:bg-primary-dark"
        />
      </div>
      <TaskEditorFilter editors={editors} activeId={activeId} />
      <TaskList tasks={tasks} showEditor />
    </div>
  );
}
