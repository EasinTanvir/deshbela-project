export const REPORTER_QUICK_ACTIONS = [
  { id: "counts", label: "My stories", action: "counts" },
  { id: "fix", label: "Needs changes", action: "fix" },
  { id: "top", label: "Most read", action: "top" },
  { id: "performance", label: "Performance", action: "performance" },
  { id: "earnings", label: "Earnings", action: "earnings" },
  { id: "plan", label: "My plan", action: "plan" },
];

export function reporterGreeting(name) {
  return {
    role: "assistant",
    text: `Hello ${name.split(" ")[0]}! I am your desk assistant. Ask about your stories, editor notes, views or earnings, or ask for help with a headline.`,
    links: [],
  };
}
