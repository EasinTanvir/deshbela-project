export default function nextId(items, prefix) {
  const numbers = items.map((item) => Number(item.id.replace(`${prefix}-`, ""))).filter(Boolean);
  return `${prefix}-${Math.max(0, ...numbers) + 1}`;
}
