export const ADMIN_LINKS = [
  { label: "Dashboard", href: "/admin", group: "Overview", icon: "LayoutDashboard", title: "Admin dashboard" },
  { label: "Tasks", href: "/admin/tasks", group: "Overview", icon: "ListChecks", childTitle: "Task" },
  { label: "Articles", href: "/admin/articles", group: "Content", icon: "FileText", childTitle: "Edit article" },
  { label: "New article", href: "/admin/articles/new", group: "Content", icon: "SquarePen" },
  { label: "Review queue", href: "/admin/reviews", group: "Content", icon: "ClipboardCheck", childTitle: "Review article" },
  { label: "Breaking news", href: "/admin/breaking-news", group: "Content", icon: "Zap" },
  { label: "Comments", href: "/admin/comments", group: "Content", icon: "MessageSquare" },
  { label: "Categories", href: "/admin/categories", group: "Content", icon: "FolderTree", adminOnly: true },
  { label: "Tags", href: "/admin/tags", group: "Content", icon: "Tags" },
  { label: "Media library", href: "/admin/media", group: "Content", icon: "Image" },
  { label: "Users and roles", href: "/admin/users", group: "People", icon: "Users", childTitle: "User", adminOnly: true },
  { label: "Reporter applications", href: "/admin/applications", group: "People", icon: "UserPlus" },
  { label: "Reporters", href: "/admin/reporters", group: "People", icon: "UserRound", adminOnly: true },
  { label: "Monetized reporters", href: "/admin/earnings", group: "People", icon: "Wallet", title: "Monetized reporters", childTitle: "Reporter earnings", adminOnly: true },
  { label: "Pay reporters", href: "/admin/payments", group: "People", icon: "HandCoins", childTitle: "Make a payment", adminOnly: true },
  { label: "Subscribers", href: "/admin/subscriptions", group: "Subscriptions", icon: "Crown", title: "Reporter subscriptions", childTitle: "Subscriber" },
  { label: "Payments and invoices", href: "/admin/subscription-payments", group: "Subscriptions", icon: "Receipt", title: "Subscription payments", childTitle: "Invoice", adminOnly: true },
  { label: "Discounts", href: "/admin/subscription-discounts", group: "Subscriptions", icon: "BadgePercent", title: "Subscription discounts", adminOnly: true },
  { label: "Podcasts", href: "/admin/podcasts", group: "Broadcast", icon: "Mic" },
  { label: "Live streams", href: "/admin/live", group: "Broadcast", icon: "Radio" },
  // { label: "Banner ads", href: "/admin/ads", group: "Broadcast", icon: "Megaphone", adminOnly: true },
  { label: "Ad scripts", href: "/admin/ad-scripts", group: "Broadcast", icon: "Code", childTitle: "Ad script" },
  { label: "Messages", href: "/admin/messages", group: "Broadcast", icon: "Mail", adminOnly: true },
  { label: "Website pages", href: "/admin/pages", group: "Website", icon: "FileStack", adminOnly: true },
  { label: "SEO settings", href: "/admin/seo", group: "Website", icon: "Search", adminOnly: true },
  { label: "Site settings", href: "/admin/settings", group: "Website", icon: "Settings", adminOnly: true },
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
