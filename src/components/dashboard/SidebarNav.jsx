import Link from "next/link";
import NavLinkSpinner from "@/components/dashboard/NavLinkSpinner";
import { NAV_ICONS } from "@/components/dashboard/navIcons";

export default function SidebarNav({ label, groups, activeHref }) {
  return (
    <nav aria-label={label} className="space-y-6">
      {groups.map((group) => (
        <div key={group.label}>
          <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">{group.label}</p>
          <ul className="space-y-0.5">
            {group.links.map((link) => {
              const Icon = NAV_ICONS[link.icon];
              const isActive = link.href === activeHref;

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                      isActive
                        ? "bg-primary font-semibold text-paper"
                        : "font-medium text-ink/75 hover:bg-desk hover:text-ink"
                    }`}
                  >
                    <Icon className={`h-[18px] w-[18px] shrink-0 ${isActive ? "text-paper" : "text-muted"}`} strokeWidth={1.75} aria-hidden="true" />
                    <span className="truncate">{link.label}</span>
                    <NavLinkSpinner />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
