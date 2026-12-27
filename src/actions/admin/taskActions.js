"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser, isAdmin } from "@/lib/currentUser";
import { createTask, deleteTask, getTask, isEditor, saveFeedback, submitTask, updateTask } from "@/lib/taskData";
import { checkTask, readTaskForm } from "@/lib/taskForm";

async function currentAdmin() {
  const user = await getCurrentUser();
  return user && isAdmin(user) ? user : null;
}

function refresh() {
  revalidatePath("/admin/tasks", "layout");
  revalidatePath("/admin/users");
}

export async function saveTask(formData) {
  const admin = await currentAdmin();
  const values = readTaskForm(formData);
  if (!admin) return { status: "error", errors: { form: "Only an administrator can give tasks." }, values };

  const taskId = String(formData.get("taskId") || "");
  const task = taskId ? await getTask(taskId) : null;
  if (taskId && !task) return { status: "error", errors: { form: "This task was not found." }, values };

  const errors = checkTask(values, Boolean(task));
  if (!task && !(await isEditor(values.editorId))) errors.editorId = "Please choose an editor.";
  if (Object.keys(errors).length > 0) return { status: "error", errors, values, message: "Please fix the marked fields." };

  if (task) await updateTask(task, values);
  else await createTask({ ...values, items: values.items.map((item) => item.text) }, admin.id);

  refresh();
  return { status: "success", message: task ? "Task updated." : "Task sent to the editor.", errors: {}, values: {} };
}

export async function removeTask(formData) {
  if (!(await currentAdmin())) return { status: "error", message: "Only an administrator can delete tasks." };

  const task = await getTask(String(formData.get("taskId") || ""));
  if (!task) return { status: "error", message: "This task was not found." };

  await deleteTask(task.id);
  refresh();
  return { status: "success", message: "Task deleted.", redirectTo: "/admin/tasks" };
}

export async function finishTask(formData) {
  const user = await getCurrentUser();
  const task = await getTask(String(formData.get("taskId") || ""));
  if (!user || !task || task.editorId !== user.id) return { status: "error", errors: { form: "This task is not yours." } };
  if (task.status === "SUBMITTED") return { status: "error", errors: { form: "You have already sent this task." } };

  const doneIds = formData.getAll("done").map(String);
  const note = String(formData.get("note") || "").trim();
  const errors = {};
  if (task.items.some((item) => !doneIds.includes(item.id))) errors.form = "Please tick every point before you send the task.";
  if (note.length > 1000) errors.note = "Please keep the note under 1000 letters.";
  if (Object.keys(errors).length > 0) return { status: "error", errors, message: errors.form || "Please fix the marked fields." };

  await submitTask(task, doneIds, note);
  refresh();
  return { status: "success", message: "Task sent to the admin.", errors: {} };
}

export async function giveTaskFeedback(formData) {
  if (!(await currentAdmin())) return { status: "error", errors: { form: "Only an administrator can give feedback." } };

  const task = await getTask(String(formData.get("taskId") || ""));
  if (!task || task.status !== "SUBMITTED") return { status: "error", errors: { form: "This task has not been sent yet." } };

  const feedback = String(formData.get("feedback") || "").trim();
  if (feedback.length < 3 || feedback.length > 1000) {
    return { status: "error", errors: { feedback: "Please write feedback between 3 and 1000 letters." }, message: "Please fix the marked fields." };
  }

  await saveFeedback(task.id, feedback);
  refresh();
  return { status: "success", message: "Feedback saved.", errors: {} };
}
