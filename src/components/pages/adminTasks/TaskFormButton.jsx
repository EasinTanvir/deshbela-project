"use client";

import { ListPlus, Pencil } from "lucide-react";
import { useState } from "react";
import Modal from "@/components/common/Modal";
import TaskForm from "@/components/pages/adminTasks/TaskForm";

export default function TaskFormButton({ task, editorId, editorName, editors, className }) {
  const [open, setOpen] = useState(false);
  const Icon = task ? Pencil : ListPlus;
  const title = task ? "Edit task" : editorName ? `New task for ${editorName}` : "New task";

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        <Icon className="h-4 w-4" aria-hidden="true" />
        {task ? "Edit" : "New task"}
      </button>
      {open && (
        <Modal
          id={task ? `edit-task-${task.id}` : `new-task-${editorId || "any"}`}
          title={title}
          description={task ? "Ticked points stay ticked unless you change their text." : "The editor sees this task in their Tasks page."}
          size="max-w-2xl"
          onClose={() => setOpen(false)}
        >
          <TaskForm task={task} editorId={editorId} editors={editors} onDone={() => setOpen(false)} />
        </Modal>
      )}
    </>
  );
}
