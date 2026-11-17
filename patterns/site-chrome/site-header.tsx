"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { ContactDialog } from "@/components/contact-dialog";
import { NavDropdown } from "@/components/nav-dropdown";
import { cn } from "@/lib/utils";
import { NAV_LINKS, type NavLink as NavLinkType } from "@/lib/site";

/**
 * A nav item is active for its own route and for everything nested under it,
 * so `/services/communication/data-visualization` still marks "Services".
 * Exact-match would leave the whole services tree with no active item.
 */
function isActive(pathname: string, href: string) {
  const path = href.split("#")[0];
  return pathname === path || pathname.startsWith(`${path}/`);
}

// The underline is a pseudo-element that grows from the left on hover; the
// active link keeps it fully drawn, so there is never a second underline.
const desktopLinkClass =
  "relative font-mono text-button-sm font-medium py-1 transition-colors hover:text-text-link after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-out after:content-[''] hover:after:scale-x-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-page rounded";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  // A soft shadow once the page has moved under the header. Passive and
  // rAF-throttled so scrolling never waits on it.
  React.useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header
      data-scrolled={scrolled ? "" : undefined}
      className="sticky top-0 z-40 w-full border-b border-border-subtle bg-surface-subtle/95 backdrop-blur-sm transition-shadow duration-300 data-[scrolled]:shadow-sm"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 sm:px-12 lg:px-20">
        <Link
          href="/"
          className="rounded transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-page"
        >
          {/* Two files, swapped by theme: the wordmark is dark navy, which
              disappears on the dark surface. */}
          <Image
            src="/images/_ScienceUX_logo-2026-with-text.svg"
            alt="ScienceUX"
            width={152}
            height={42}
            priority
            className="dark:hidden"
          />
          <Image
            src="/images/_ScienceUX_logo-2026-with-text-dark.svg"
            alt="ScienceUX"
            width={152}
            height={42}
            priority
            className="hidden dark:block"
          />
        </Link>

        <nav
          className="hidden md:flex items-center gap-8"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link.href);

            if (link.children?.length) {
              return (
                <NavDropdown
                  key={link.href}
                  label={link.label}
                  href={link.href}
                  items={link.children}
                  active={active}
                />
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  desktopLinkClass,
                  active
                    ? "text-text-primary after:scale-x-100"
                    : "text-text-secondary"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          {/*
            The breakpoint lives on the wrapper, not on Button. Button's base
            classes start with `inline-flex`, and an unprefixed `hidden` on the
            same element loses to it in the generated stylesheet's source order.
          */}
          <span className="hidden sm:inline-flex">
            <ContactDialog
              label="Contact us"
              variant="outline"
              size="sm"
              placement="header"
            />
          </span>

          <button
            type="button"
            className="inline-flex md:hidden h-11 w-11 shrink-0 items-center justify-center rounded-lg text-text-primary hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-page cursor-pointer"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden max-h-[calc(100vh-4rem)] overflow-y-auto border-b border-border-subtle bg-surface-elevated px-6 py-4 space-y-3">
          <nav className="flex flex-col" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) =>
              link.children?.length ? (
                <MobileDisclosure
                  key={link.href}
                  link={link}
                  pathname={pathname}
                  onNavigate={closeMobileMenu}
                />
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMobileMenu}
                  className={cn(
                    // min-h-12 rather than padding alone: every row clears the
                    // 44px touch target on its own, including the short ones.
                    "flex min-h-12 items-center font-mono text-button-sm font-medium text-text-primary transition-colors hover:text-text-link",
                    isActive(pathname, link.href) && "underline underline-offset-4"
                  )}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          <div className="border-t border-border-subtle pt-3">
            <ContactDialog
              label="Contact us"
              variant="outline"
              size="sm"
              className="w-full justify-center"
              placement="mobile_menu"
            />
          </div>
        </div>
      )}
    </header>
  );
}

/**
 * Mobile submenu: a row that expands in place rather than a second screen.
 *
 * The parent link and the expand control are separate targets on the same row,
 * so tapping "Services" still goes to the Services page and only the chevron
 * expands. Collapsing them into one control would mean the parent page is
 * unreachable from the menu, which is the usual trap with this pattern.
 *
 * Starts expanded when you are already somewhere under it, so the current
 * section is visible without a tap.
 */
function MobileDisclosure({
  link,
  pathname,
  onNavigate,
}: {
  link: NavLinkType;
  pathname: string;
  onNavigate: () => void;
}) {
  const active = isActive(pathname, link.href);
  const [expanded, setExpanded] = React.useState(active);
  const panelId = `mobile-nav-${link.label.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <div className="border-b border-border-subtle last:border-b-0">
      <div className="flex items-center justify-between gap-2">
        <Link
          href={link.href}
          onClick={onNavigate}
          className={cn(
            "flex min-h-12 flex-1 items-center font-mono text-button-sm font-medium text-text-primary transition-colors hover:text-text-link",
            active && "underline underline-offset-4"
          )}
        >
          {link.label}
        </Link>

        <button
          type="button"
          onClick={() => setExpanded((previous) => !previous)}
          aria-expanded={expanded}
          aria-controls={panelId}
          aria-label={`${expanded ? "Collapse" : "Expand"} ${link.label}`}
          className="-mr-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-text-secondary transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer"
        >
          <ChevronDown
            aria-hidden="true"
            className={cn(
              "h-4 w-4 transition-transform duration-150",
              expanded && "rotate-180"
            )}
          />
        </button>
      </div>

      {expanded && (
        <ul id={panelId} className="mb-2 space-y-1 pl-4">
          {link.children?.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                onClick={onNavigate}
                className="flex min-h-11 flex-col justify-center rounded-lg py-1 transition-colors hover:bg-surface-muted"
              >
                <span className="font-sans text-label-md font-medium text-text-primary">
                  {child.label}
                </span>
                <span className="font-sans text-body-xs text-text-muted">
                  {child.description}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
