import Breadcrumb from "@/components/common/Breadcrumb";

export default function DashboardTitle({ items, title }) {
  return (
    <div className="mb-8 border-b border-line pb-5 print:hidden">
      <Breadcrumb items={items} />
      <h1 className="mt-2 text-2xl font-bold leading-tight tracking-tight text-ink sm:text-[28px]">{title}</h1>
    </div>
  );
}
