import { BadgeDollarSign, PenLine, UserCheck, UserRound, Users } from "lucide-react";
import StatCard from "@/components/common/StatCard";

export default function PeopleCountBoxes({ people }) {
  const boxes = [
    { label: "Total users", value: people.users, href: "/admin/users", icon: Users },
    { label: "Reporters", value: people.authors, href: "/admin/reporters", icon: PenLine },
    { label: "Editors", value: people.editors, href: "/admin/users", icon: UserCheck },
    { label: "Regular Reporters", value: people.regularAuthors, href: "/admin/reporters", icon: UserRound },
    { label: "Monetized Reporters", value: people.monetizedAuthors, href: "/admin/earnings", tone: "text-brand", icon: BadgeDollarSign },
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
