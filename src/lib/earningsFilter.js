export const PAY_FILTERS = [
  { value: "all", label: "All reporters" },
  { value: "approved", label: "Approved for pay" },
  { value: "notApproved", label: "Not approved yet" },
];

export const MONEY_FILTERS = [
  { value: "all", label: "Any amount" },
  { value: "earning", label: "Has earned money" },
  { value: "due", label: "Payment due" },
  { value: "settled", label: "Fully paid" },
];

export const SORTS = [
  { value: "earned", label: "Highest earning" },
  { value: "due", label: "Highest payment due" },
  { value: "views", label: "Most views" },
  { value: "name", label: "Name (A to Z)" },
];

function pick(list, value, fallback) {
  return list.some((item) => item.value === value) ? value : fallback;
}

export function readEarningFilters(params) {
  const minValue = Number(typeof params.min === "string" ? params.min : "");

  return {
    q: typeof params.q === "string" ? params.q.trim().slice(0, 60) : "",
    pay: pick(PAY_FILTERS, params.pay, "all"),
    money: pick(MONEY_FILTERS, params.money, "all"),
    min: Number.isFinite(minValue) && minValue > 0 ? minValue : 0,
    sort: pick(SORTS, params.sort, "earned"),
  };
}

export function isFiltered(filters) {
  return Boolean(filters.q) || filters.pay !== "all" || filters.money !== "all" || filters.min > 0;
}

export function filterEarnings(rows, filters) {
  const search = filters.q.toLowerCase();

  const shown = rows.filter((row) => {
    if (search && !row.name.toLowerCase().includes(search)) return false;
    if (filters.pay === "approved" && !row.isApproved) return false;
    if (filters.pay === "notApproved" && row.isApproved) return false;
    if (filters.money === "earning" && row.earned <= 0) return false;
    if (filters.money === "due" && row.due <= 0) return false;
    if (filters.money === "settled" && !(row.earned > 0 && row.due === 0)) return false;
    if (filters.min > 0 && row.earned < filters.min) return false;
    return true;
  });

  const sorters = {
    earned: (a, b) => b.earned - a.earned || a.name.localeCompare(b.name),
    due: (a, b) => b.due - a.due || a.name.localeCompare(b.name),
    views: (a, b) => b.views - a.views || a.name.localeCompare(b.name),
    name: (a, b) => a.name.localeCompare(b.name),
  };

  return [...shown].sort(sorters[filters.sort]);
}

export function totalsOf(rows) {
  const sum = (key) => Math.round(rows.reduce((total, row) => total + row[key], 0) * 100) / 100;

  return {
    reporters: rows.length,
    approved: rows.filter((row) => row.isApproved).length,
    stories: sum("stories"),
    views: sum("views"),
    earned: sum("earned"),
    paid: sum("paid"),
    due: sum("due"),
  };
}
