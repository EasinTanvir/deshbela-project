import StatCard from "@/components/common/StatCard";
import { STATUS_ICONS } from "@/components/dashboard/statusIcons";

export default function ArticleCountBoxes({ counts }) {
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {counts.map((status) => (
        <li key={status.value}>
          <StatCard
            label={status.label}
            value={status.count}
            href={`/admin/articles?status=${status.slug}`}
            icon={STATUS_ICONS[status.slug]}
          />
        </li>
      ))}
    </ul>
  );
}
