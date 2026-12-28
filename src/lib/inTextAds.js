export function adSpotsFor(blocks, ad) {
  const spots = new Set();
  if (!ad) return spots;

  let paragraphs = 0;
  blocks.forEach((block, index) => {
    if (block.type !== "paragraph") return;
    paragraphs += 1;
    if (paragraphs % ad.everyParagraphs === 0 && spots.size < ad.adCount) spots.add(index);
  });

  return spots;
}
