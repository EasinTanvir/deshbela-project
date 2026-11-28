import CategoryRow from "@/components/pages/admin/CategoryRow";

export default function CategoryList({ tree }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {tree.map((parent) => (
        <li key={parent.id}>
          <CategoryRow category={parent} isChild={false} />
          {parent.children.length > 0 && (
            <ul className="border-t border-line">
              {parent.children.map((child) => (
                <li key={child.id}>
                  <CategoryRow category={child} isChild />
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}
