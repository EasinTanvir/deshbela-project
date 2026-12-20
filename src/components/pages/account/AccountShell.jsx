import DashboardShell from "@/components/dashboard/DashboardShell";
import DashboardTitle from "@/components/dashboard/DashboardTitle";
import SidebarNav from "@/components/dashboard/SidebarNav";

const accountGroups = [
  {
    label: "Menu",
    links: [
      { label: "My profile", href: "/account", icon: "UserRound" },
      { label: "Saved news", href: "/account/bookmarks", icon: "Bookmark" },
      { label: "My news feed", href: "/account/feed", icon: "Newspaper" },
      { label: "Notifications", href: "/account/notifications", icon: "Bell" },
    ],
  },
  {
    label: "Membership",
    links: [
      { label: "My membership", href: "/account/membership", icon: "CreditCard" },
      { label: "Become a reporter", href: "/become-a-reporter", icon: "PenLine" },
    ],
  },
];

export default function AccountShell({ title, href, children }) {
  const breadcrumbItems = [{ label: "My account", href: "/account" }];
  if (href !== "/account") breadcrumbItems.push({ label: title, href });

  return (
    <DashboardShell
      panelLabel="My account"
      menu={<SidebarNav label="My account" groups={accountGroups} activeHref={href} />}
    >
      <DashboardTitle items={breadcrumbItems} title={title} />
      {children}
    </DashboardShell>
  );
}
