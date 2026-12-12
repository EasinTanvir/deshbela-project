import StatCard from "@/components/common/StatCard";

export default function PeopleCountBoxes({ people }) {
  const boxes = [
    { label: "Total users", value: people.users, href: "/admin/users" },
    { label: "Reporters", value: people.authors, href: "/admin/reporters" },
    { label: "Editors", value: people.editors, href: "/admin/users" },
    { label: "Regular Reporters", value: people.regularAuthors, href: "/admin/reporters" },
    { label: "Monetized Reporters", value: people.monetizedAuthors, href: "/admin/earnings", tone: "text-brand" },
  ];

  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {boxes.map((box) => (
        <li key={box.label}>
          <StatCard {...box} />
        </li>
      ))}
    </ul>
  );
}
