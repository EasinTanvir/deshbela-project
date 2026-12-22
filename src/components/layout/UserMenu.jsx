"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { logOut } from "@/actions/common/logoutActions";
import ActionButton from "@/components/common/ActionButton";

export default function UserMenu({ name, dashboardHref, dashboardLabel }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    function closeOnOutsideClick(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) setOpen(false);
    }

    function closeOnEscape(event) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="flex items-center gap-1 font-semibold text-ink hover:underline in-data-[dashboard]:gap-2 in-data-[dashboard]:rounded-lg in-data-[dashboard]:py-1 in-data-[dashboard]:pl-1 in-data-[dashboard]:pr-2 in-data-[dashboard]:hover:bg-desk in-data-[dashboard]:hover:no-underline"
      >
        <span
          aria-hidden="true"
          className="hidden h-8 w-8 items-center justify-center rounded-full bg-brand-soft text-sm font-bold text-brand in-data-[dashboard]:flex"
        >
          {name.charAt(0)}
        </span>
        <span data-no-translate className="max-w-40 truncate">{name}</span>
        <svg
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
          className={`h-4 w-4 ${open ? "rotate-180" : ""}`}
        >
          <path d="M5 8l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div role="menu" className="absolute right-0 top-full z-50 mt-2 w-48 border border-line bg-surface py-1 in-data-[dashboard]:overflow-hidden in-data-[dashboard]:rounded-xl in-data-[dashboard]:bg-paper in-data-[dashboard]:shadow-sm">
          <Link
            href="/account"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="block px-4 py-2 font-semibold text-ink hover:underline"
          >
            My account
          </Link>
          {dashboardHref && (
            <Link
              href={dashboardHref}
              role="menuitem"
              onClick={() => setOpen(false)}
              className="block px-4 py-2 font-semibold text-ink hover:underline"
            >
              {dashboardLabel}
            </Link>
          )}
          <ActionButton
            action={logOut}
            reload
            className="block w-full border-t border-line px-4 py-2 text-left font-semibold text-muted hover:text-ink hover:underline"
          >
            Log out
          </ActionButton>
        </div>
      )}
    </div>
  );
}
