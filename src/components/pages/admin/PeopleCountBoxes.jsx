import Link from "next/link";

export default function PeopleCountBoxes({ people }) {
  const boxes = [
    { label: "Total users", value: people.users, href: "/admin/users" },
    { label: "Authors", value: people.authors, href: "/admin/reporters" },
    { label: "Editors", value: people.editors, href: "/admin/users" },
    { label: "Regular Authors", value: people.regularAuthors, href: "/admin/reporters" },
    { label: "Monetized Authors", value: people.monetizedAuthors, href: "/admin/earnings" },
  ];

  return (
    <ul className="grid grid-cols-2 border-l border-t border-line sm:grid-cols-5">
      {boxes.map((box) => (
        <li key={box.label} className="border-b border-r border-line">
          <Link href={box.href} className="block px-4 py-4 hover:bg-surface">
            <span className="block font-serif text-3xl font-bold text-ink">{box.value}</span>
            <span className="text-sm text-muted">{box.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
