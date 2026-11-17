"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { NavChild } from "@/lib/site";

export interface NavDropdownProps {
  label: string;
  /** The parent destination, offered as the first item in the menu. */
  href: string;
  overviewLabel?: string;
  items: readonly NavChild[];
  active: boolean;
}

/**
 * The desktop Services menu.
 *
 * The trigger is a button, not a link, because a link that also opens a menu
 * is ambiguous for keyboard and screen-reader users — they cannot tell whether
 * Enter navigates or expands. The parent page is reachable as the first menu
 * item instead, which is unambiguous and costs one keystroke.
 *
 * Click and Enter toggle it; there is no hover-to-open. Hover opening fought
 * the click toggle directly — moving the cursor onto the trigger opened the
 * menu, and the click that followed immediately closed it again. It also
 * behaves identically on touch, where hover does not exist.
 *
 * Closes on Escape, on click outside, and when focus leaves the subtree —
 * that last one is what stops a tabbed-through menu from being left hanging
 * open behind the rest of the page.
 */
export function NavDropdown({
  label,
  href,
  overviewLabel = "All services",
  items,
  active,
}: NavDropdownProps) {
  const [open, setOpen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const menuId = `nav-menu-${label.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <div
      ref={containerRef}
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) {
          setOpen(false);
        }
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-haspopup="true"
        onClick={() => setOpen((previous) => !previous)}
        className={cn(
          "inline-flex items-center gap-1 py-1 font-mono text-button-sm font-medium transition-colors hover:text-text-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-page rounded cursor-pointer",
          active
            ? "text-text-primary underline underline-offset-4"
            : "text-text-secondary"
        )}
      >
        {label}
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-150",
            open && "rotate-180"
          )}
        />
      </button>

      {open && (
        <div
          id={menuId}
          className="absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 pt-2"
        >
          <ul className="overflow-hidden rounded-xl border border-border-subtle bg-surface-elevated p-2 shadow-lg">
            <li>
              <Link
                href={href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2 font-mono text-button-sm font-medium text-text-primary transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                {overviewLabel}
              </Link>
            </li>

            <li aria-hidden="true" className="my-2 border-t border-border-subtle" />

            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2 transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <span className="block font-sans text-label-md font-medium text-text-primary">
                    {item.label}
                  </span>
                  <span className="mt-0.5 block font-sans text-body-xs text-text-muted">
                    {item.description}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
