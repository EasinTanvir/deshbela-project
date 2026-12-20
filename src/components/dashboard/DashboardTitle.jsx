import Breadcrumb from "@/components/common/Breadcrumb";

export default function DashboardTitle({ items, title }) {
  return (
    <div className="mb-6 border-b border-line pb-4">
      <Breadcrumb items={items} />
      <h1 className="mt-3 font-serif text-2xl font-semibold leading-tight text-ink sm:text-3xl">{title}</h1>
    </div>
  );
}
