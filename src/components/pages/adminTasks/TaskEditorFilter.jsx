import Link from "next/link";

export default function TaskEditorFilter({ editors, activeId }) {
  const filters = [{ id: null, name: "All editors" }].concat(editors);

  return (
    <nav aria-label="Filter by editor">
      <ul className="flex gap-1 overflow-x-auto border-b border-line">
        {filters.map((filter) => {
          const isActive = filter.id === activeId;
          return (
            <li key={filter.id || "all"} className="shrink-0">
              <Link
                href={filter.id ? `/admin/tasks?editor=${filter.id}` : "/admin/tasks"}
                aria-current={isActive ? "page" : undefined}
                className={`block whitespace-nowrap px-3 py-2 text-sm ${isActive ? "border-b-2 border-brand font-semibold text-brand" : "text-ink hover:underline"}`}
              >
                {filter.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
