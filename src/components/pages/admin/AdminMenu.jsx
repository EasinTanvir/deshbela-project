import AdminSideMenu from "@/components/pages/admin/AdminSideMenu";
import { ADMIN_LINKS } from "@/lib/adminPages";
import { isAdmin, requireEditor } from "@/lib/currentUser";
import { groupLinks } from "@/lib/dashboardMenu";

export default async function AdminMenu() {
  const user = await requireEditor();
  const links = ADMIN_LINKS.filter((link) => isAdmin(user) || !link.adminOnly).map((link) => ({
    label: link.label,
    href: link.href,
    group: link.group,
    icon: link.icon,
  }));

  return <AdminSideMenu groups={groupLinks(links)} />;
}
