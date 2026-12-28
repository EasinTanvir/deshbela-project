export const AD_POSITIONS = {
  side: { label: "Right side", hint: "A box next to the news (300 x 250)." },
  middle: { label: "Full width, middle", hint: "A wide banner across the page (728 x 90)." },
  "in-text": { label: "Between paragraphs", hint: "Small boxes inside the story text." },
};

export const AD_PAGES = [
  { value: "home", label: "Home page", positions: ["side", "middle"] },
  { value: "article", label: "News story", positions: ["side", "middle", "in-text"] },
  { value: "category", label: "Category pages", positions: ["side"] },
  { value: "tag", label: "Tag pages", positions: ["side"] },
  { value: "gallery", label: "Photo gallery", positions: ["side"] },
  { value: "live", label: "Live", positions: ["side"] },
  { value: "podcasts", label: "Podcasts", positions: ["side"] },
];

export const AD_COUNTS = [1, 2, 3, 4, 5];

export const AD_GAPS = [
  { value: 1, label: "After every paragraph" },
  { value: 2, label: "After every 2 paragraphs" },
  { value: 3, label: "After every 3 paragraphs" },
];

export function findAdPage(value) {
  return AD_PAGES.find((page) => page.value === value) || null;
}

export function adPlaceLabel(page, position) {
  const pageLabel = findAdPage(page)?.label || page;
  const positionLabel = AD_POSITIONS[position]?.label || position;
  return `${pageLabel} · ${positionLabel}`;
}
