import TaskDesk from "@/components/pages/adminTasks/TaskDesk";

export const metadata = {
  title: "Tasks",
  robots: { index: false },
};

export default function TasksPage({ searchParams }) {
  return <TaskDesk searchParams={searchParams} />;
}
