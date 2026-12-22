export const REPORTER_MENU = [
  {
    label: "Menu",
    links: [
      { label: "Dashboard", href: "/reporter", icon: "LayoutDashboard" },
      { label: "My articles", href: "/reporter/articles", icon: "FileText" },
      { label: "Write an article", href: "/reporter/articles/new", icon: "SquarePen" },
      { label: "My media", href: "/reporter/media", icon: "Image" },
    ],
  },
  {
    label: "Account",
    links: [
      { label: "My profile", href: "/reporter/profile", icon: "UserRound" },
      { label: "Earnings", href: "/reporter/earnings", icon: "Wallet" },
      { label: "Performance", href: "/reporter/performance", icon: "ChartColumn" },
    ],
  },
  {
    label: "Subscription",
    links: [
      { label: "Subscription", href: "/reporter/subscription", icon: "Crown" },
      { label: "Billing", href: "/reporter/billing", icon: "Receipt" },
    ],
  },
];

export const ACCOUNT_MENU = [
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
