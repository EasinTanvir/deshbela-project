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
        className="flex items-center gap-1 font-semibold text-ink hover:underline"
      >
        <span data-no-translate>{name}</span>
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
        <div role="menu" className="absolute right-0 top-full z-50 mt-2 w-48 border border-line bg-surface py-1">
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
