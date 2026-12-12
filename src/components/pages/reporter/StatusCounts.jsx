import StatCard from "@/components/common/StatCard";

export default function StatusCounts({ counts }) {
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {counts.map((status) => (
        <li key={status.value}>
          <StatCard label={status.label} value={status.count} href={`/reporter/articles?status=${status.slug}`} />
        </li>
      ))}
    </ul>
  );
}
