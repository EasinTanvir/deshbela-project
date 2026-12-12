export const ADMIN_LINKS = [
  { label: "Dashboard", href: "/admin", title: "Admin dashboard" },
  { label: "Articles", href: "/admin/articles", childTitle: "Edit article" },
  { label: "New article", href: "/admin/articles/new" },
  { label: "Review queue", href: "/admin/reviews", childTitle: "Review article" },
  { label: "Breaking news", href: "/admin/breaking-news" },
  { label: "Comments", href: "/admin/comments" },
  { label: "Categories", href: "/admin/categories", adminOnly: true },
  { label: "Tags", href: "/admin/tags" },
  { label: "Media library", href: "/admin/media" },
  { label: "Users and roles", href: "/admin/users", adminOnly: true },
  { label: "Reporter applications", href: "/admin/applications" },
  { label: "Reporters", href: "/admin/reporters", adminOnly: true },
  { label: "Monetized reporters", href: "/admin/earnings", title: "Monetized reporters", childTitle: "Reporter earnings" },
  { label: "Podcasts", href: "/admin/podcasts" },
  { label: "Live streams", href: "/admin/live" },
  { label: "Banner ads", href: "/admin/ads", adminOnly: true },
  { label: "Messages", href: "/admin/messages", adminOnly: true },
  { label: "Website pages", href: "/admin/pages", adminOnly: true },
  { label: "SEO settings", href: "/admin/seo", adminOnly: true },
  { label: "Site settings", href: "/admin/settings", adminOnly: true },
];

export function adminPageFor(pathname) {
  const exact = ADMIN_LINKS.find((link) => link.href === pathname);
  if (exact) return { title: exact.title || exact.label, menuHref: exact.href, parent: null };

  const parent = ADMIN_LINKS.find((link) => link.childTitle && pathname.startsWith(`${link.href}/`));
  if (parent) {
    return { title: parent.childTitle, menuHref: parent.href, parent: { label: parent.label, href: parent.href } };
  }

  return { title: "Admin panel", menuHref: "/admin", parent: null };
}
