import TaskDetails from "@/components/pages/adminTasks/TaskDetails";

export const metadata = {
  title: "Task",
  robots: { index: false },
};

export default async function TaskPage({ params }) {
  const { id } = await params;
  return <TaskDetails taskId={id} />;
}
