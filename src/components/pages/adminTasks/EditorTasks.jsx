import SectionTitle from "@/components/common/SectionTitle";
import TaskFormButton from "@/components/pages/adminTasks/TaskFormButton";
import TaskList from "@/components/pages/adminTasks/TaskList";
import { getTasks } from "@/lib/taskData";

export default async function EditorTasks({ editor }) {
  const tasks = await getTasks({ editorId: editor.id });

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SectionTitle title={`Tasks for ${editor.name} (${tasks.length})`} />
        <TaskFormButton
          editorId={editor.id}
          editorName={editor.name}
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-paper hover:bg-primary-dark"
        />
      </div>
      <TaskList tasks={tasks} showEditor={false} />
    </section>
  );
}
