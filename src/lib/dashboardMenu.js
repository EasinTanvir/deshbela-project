export function groupLinks(links) {
  const groups = [];

  links.forEach((link) => {
    const existing = groups.find((group) => group.label === link.group);
    if (existing) existing.links.push(link);
    else groups.push({ label: link.group, links: [link] });
  });

  return groups;
}
