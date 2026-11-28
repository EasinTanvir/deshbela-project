import SideMenu from "@/components/common/SideMenu";
import { isAdmin, requireEditor } from "@/lib/currentUser";

const adminLinks = [
  { label: "Dashboard", href: "/admin" },
  { label: "Articles", href: "/admin/articles" },
  { label: "New article", href: "/admin/articles/new" },
  { label: "Review queue", href: "/admin/reviews" },
  { label: "Breaking news", href: "/admin/breaking-news" },
  { label: "Categories", href: "/admin/categories", adminOnly: true },
  { label: "Tags", href: "/admin/tags" },
  { label: "Media library", href: "/admin/media" },
  { label: "Users and roles", href: "/admin/users", adminOnly: true },
  { label: "Reporters", href: "/admin/reporters", adminOnly: true },
  { label: "Banner ads", href: "/admin/ads", adminOnly: true },
  { label: "Messages", href: "/admin/messages", adminOnly: true },
  { label: "Website pages", href: "/admin/pages", adminOnly: true },
  { label: "SEO settings", href: "/admin/seo", adminOnly: true },
  { label: "Backups", href: "/admin/backups", adminOnly: true },
  { label: "Site settings", href: "/admin/settings", adminOnly: true },
];

export default async function AdminMenu({ activeHref }) {
  const user = await requireEditor();
  const links = isAdmin(user) ? adminLinks : adminLinks.filter((link) => !link.adminOnly);

  return <SideMenu label="Admin panel" links={links} activeHref={activeHref} />;
}
