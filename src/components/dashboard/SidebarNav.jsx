import Link from "next/link";
import { NAV_ICONS } from "@/components/dashboard/navIcons";

export default function SidebarNav({ label, groups, activeHref }) {
  return (
    <nav aria-label={label} className="space-y-5">
      {groups.map((group) => (
        <div key={group.label}>
          <p className="mb-2 px-2">
            <span className="rounded-md border border-line bg-paper px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted">
              {group.label}
            </span>
          </p>
          <ul className="space-y-1">
            {group.links.map((link) => {
              const Icon = NAV_ICONS[link.icon];
              const isActive = link.href === activeHref;

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-xl border px-3 py-2 text-[15px] ${
                      isActive
                        ? "border-line bg-paper font-semibold text-ink shadow-sm"
                        : "border-transparent text-ink/80 hover:bg-paper/70 hover:text-ink"
                    }`}
                  >
                    <Icon className={`h-[18px] w-[18px] shrink-0 ${isActive ? "text-brand" : "text-muted"}`} strokeWidth={1.75} aria-hidden="true" />
                    <span className="truncate">{link.label}</span>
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
