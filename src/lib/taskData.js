import { alias } from "drizzle-orm/pg-core";
import { asc, count, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { editorTasks, users } from "@/db/schema";
import nextId from "@/lib/nextId";

const creators = alias(users, "creators");

export function deadlineEnd(deadline) {
  return new Date(`${deadline}T23:59:59+06:00`);
}

export function taskTiming(task, now = new Date()) {
  const end = deadlineEnd(task.deadline);
  if (task.status === "SUBMITTED") return task.submittedAt && new Date(task.submittedAt) > end ? "LATE" : "ON_TIME";
  return now > end ? "OVERDUE" : "OPEN";
}

function toTask({ task, editorName, creatorName }) {
  const items = Array.isArray(task.items) ? task.items : [];
  return {
    ...task,
    items,
    doneCount: items.filter((item) => item.done).length,
    editorName: editorName || "Editor",
    creatorName: creatorName || "Admin",
    timing: taskTiming(task),
  };
}

function taskQuery() {
  return db
    .select({ task: editorTasks, editorName: users.name, creatorName: creators.name })
    .from(editorTasks)
    .leftJoin(users, eq(users.id, editorTasks.editorId))
    .leftJoin(creators, eq(creators.id, editorTasks.createdBy));
}

export async function getTasks({ editorId } = {}) {
  const query = taskQuery();
  const rows = await (editorId ? query.where(eq(editorTasks.editorId, editorId)) : query).orderBy(
    asc(editorTasks.status),
    asc(editorTasks.deadline),
    desc(editorTasks.createdAt),
  );
  return rows.map(toTask);
}

export async function getTask(taskId) {
  const [row] = await taskQuery().where(eq(editorTasks.id, taskId)).limit(1);
  return row ? toTask(row) : null;
}

export async function getEditors() {
  return db
    .select({ id: users.id, name: users.name })
    .from(users)
    .where(eq(users.roleId, "role-editor"))
    .orderBy(asc(users.name));
}

export async function isEditor(userId) {
  const [user] = await db.select({ roleId: users.roleId }).from(users).where(eq(users.id, userId)).limit(1);
  return Boolean(user && user.roleId === "role-editor");
}

export async function getTaskCounts() {
  const rows = await db.select({ editorId: editorTasks.editorId, total: count() }).from(editorTasks).groupBy(editorTasks.editorId);
  return new Map(rows.map((row) => [row.editorId, row.total]));
}

export async function createTask({ editorId, title, description, items, deadline }, adminId) {
  const now = new Date().toISOString();
  await db.insert(editorTasks).values({
    id: await nextId(editorTasks, "task"),
    editorId,
    title,
    description,
    items: items.map((text, index) => ({ id: String(index + 1), text, done: false })),
    deadline,
    createdBy: adminId,
    createdAt: now,
    updatedAt: now,
  });
}

export async function updateTask(task, { title, description, items, deadline }) {
  let lastId = Math.max(0, ...task.items.map((item) => Number(item.id) || 0));
  const kept = items.map(({ id, text }) => {
    const old = task.items.find((item) => item.id === id);
    if (old) return { id, text, done: old.done && old.text === text };
    lastId += 1;
    return { id: String(lastId), text, done: false };
  });

  await db
    .update(editorTasks)
    .set({ title, description, items: kept, deadline, updatedAt: new Date().toISOString() })
    .where(eq(editorTasks.id, task.id));
}

export async function deleteTask(taskId) {
  await db.delete(editorTasks).where(eq(editorTasks.id, taskId));
}

export async function submitTask(task, doneIds, note) {
  const now = new Date().toISOString();
  await db
    .update(editorTasks)
    .set({
      items: task.items.map((item) => ({ ...item, done: doneIds.includes(item.id) })),
      editorNote: note,
      status: "SUBMITTED",
      submittedAt: now,
      updatedAt: now,
    })
    .where(eq(editorTasks.id, task.id));
}

export async function saveFeedback(taskId, feedback) {
  const now = new Date().toISOString();
  await db.update(editorTasks).set({ feedback, feedbackAt: now, updatedAt: now }).where(eq(editorTasks.id, taskId));
}
