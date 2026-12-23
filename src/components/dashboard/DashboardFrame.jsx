"use client";

import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function DashboardFrame({ brand, sidebar, dateline, actions, children }) {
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
    <div data-dashboard className="min-h-screen bg-desk [--font-serif:var(--font-sans)] print:bg-paper lg:flex">
      {open && <div onClick={() => setOpenPath(null)} aria-hidden="true" className="fixed inset-0 z-40 bg-ink/40 lg:hidden" />}

      <aside
        id="dashboard-sidebar"
        className={`fixed inset-y-0 left-0 z-50 w-72 print:hidden max-w-[85vw] border-r border-line bg-paper transition-transform motion-reduce:transition-none lg:sticky lg:top-0 lg:z-auto lg:h-screen lg:w-64 lg:max-w-none lg:shrink-0 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          type="button"
          onClick={() => setOpenPath(null)}
          aria-label="Close menu"
          className="absolute right-3 top-3.5 flex h-9 w-9 items-center justify-center rounded-lg text-muted hover:bg-desk hover:text-ink lg:hidden"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
        {sidebar}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 print:hidden items-center justify-between gap-3 border-b border-line bg-paper px-3 text-sm sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setOpenPath(pathname)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="dashboard-sidebar"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line text-ink hover:bg-desk lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="lg:hidden">{brand}</div>
            <div className="hidden lg:block">{dateline}</div>
          </div>
          {actions}
        </header>

        <main className="min-w-0 flex-1 p-3 pb-24 sm:p-6 sm:pb-24 lg:p-8 lg:pb-24 print:p-0">
          <div className="mx-auto max-w-7xl rounded-2xl border border-line bg-paper p-4 shadow-sm sm:p-6 lg:p-8 print:border-0 print:p-0 print:shadow-none">{children}</div>
        </main>
      </div>
    </div>
  );
}
