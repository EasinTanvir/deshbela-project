"use client";

import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function DashboardFrame({ brand, sidebar, actions, children }) {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState(null);
  const open = openPath === pathname;

  useEffect(() => {
    if (!open) return;

    function closeOnEscape(event) {
      if (event.key === "Escape") setOpenPath(null);
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <div data-dashboard className="min-h-screen bg-paper p-3 [--font-serif:var(--font-sans)] lg:flex lg:gap-3">
      {open && <div onClick={() => setOpenPath(null)} aria-hidden="true" className="fixed inset-0 z-40 bg-ink/40 lg:hidden" />}

      <aside
        id="dashboard-sidebar"
        className={`fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] border-r border-line bg-surface transition-transform motion-reduce:transition-none lg:sticky lg:top-3 lg:z-auto lg:h-[calc(100vh-1.5rem)] lg:w-64 lg:max-w-none lg:shrink-0 lg:translate-x-0 lg:rounded-2xl lg:border ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          type="button"
          onClick={() => setOpenPath(null)}
          aria-label="Close menu"
          className="absolute right-3 top-4 flex h-9 w-9 items-center justify-center rounded-lg text-muted hover:bg-paper hover:text-ink lg:hidden"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
        {sidebar}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex items-center justify-between gap-3 px-1 text-xs lg:justify-end">
          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              onClick={() => setOpenPath(pathname)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="dashboard-sidebar"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-paper text-ink hover:bg-surface"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            {brand}
          </div>
          {actions}
        </div>

        <main className="min-w-0 flex-1 rounded-2xl border border-line bg-paper p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
