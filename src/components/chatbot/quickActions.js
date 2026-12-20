export function buildQuickActions(categories) {
  return [
    { id: "reporter", label: "How to become a reporter", action: "reporter" },
    { id: "breaking", label: "Breaking news", action: "breaking" },
    ...categories.map((category) => ({
      id: `category-${category.name}`,
      label: `${category.name} news`,
      action: "category",
      category: category.name,
    })),
  ];
}

export const GREETING = {
  role: "assistant",
  text: "Hello! I am the Deshbela assistant. Pick a topic below or ask me about our news.",
  links: [],
};
