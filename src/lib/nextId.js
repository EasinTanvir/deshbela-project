import { db } from "@/db";

export default async function nextId(table, prefix) {
  const rows = await db.select({ id: table.id }).from(table);
  const numbers = rows.map((row) => Number(row.id.replace(`${prefix}-`, ""))).filter(Boolean);
  return `${prefix}-${Math.max(0, ...numbers) + 1}`;
}
