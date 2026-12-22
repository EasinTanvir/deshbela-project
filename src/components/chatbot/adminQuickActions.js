export const ADMIN_QUICK_ACTIONS = [
  { id: "overview", label: "Site overview", action: "overview" },
  { id: "posts", label: "Post counts", action: "posts" },
  { id: "queue", label: "Review queue", action: "queue" },
  { id: "people", label: "Users and reporters", action: "people" },
  { id: "applications", label: "Reporter requests", action: "applications" },
  { id: "earnings", label: "Reporter earnings", action: "earnings" },
  { id: "inbox", label: "Messages", action: "inbox" },
  { id: "subscriptions", label: "Subscribers", action: "subscriptions" },
];

export const ADMIN_GREETING = {
  role: "assistant",
  text: "Hello! I can read the site numbers for you. Pick a button below or ask a question, for example how many posts are pending.",
  links: [],
};
