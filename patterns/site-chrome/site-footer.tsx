import * as React from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { Container } from "@/components/ui/section";
import { RedditIcon } from "@/components/icons/reddit";
import {
  FOOTER_EXPLORE_LINKS,
  FOOTER_LEGAL_LINKS,
  SITE_NAME,
  SITE_TAGLINE,
  SOCIAL_LINKS,
} from "@/lib/site";

const linkClass =
  "inline-block py-1.5 font-sans text-body-sm text-text-secondary hover:text-text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-page rounded";

// The gutter comes from Container so the footer's left edge lines up with the
// header and every page section. Applying the padding outside a centred
// max-width instead lets the two drift apart at wide viewports.
export function SiteFooter() {
  return (
    <footer className="w-full border-t border-border-subtle bg-surface-subtle pt-20 pb-12">
      <Container className="space-y-16">
        {/* Connect takes the width of its button row, so the row never wraps
            or pokes past the content edge; the brand column takes the rest. */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_auto]">
          <div className="space-y-3 md:col-span-3 lg:col-span-1">
            <Link
              href="/"
              className="inline-block font-serif text-heading-sm font-medium text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-page rounded"
            >
              {SITE_NAME}
            </Link>
            <p className="font-sans text-body-sm text-text-secondary max-w-sm">
              {SITE_TAGLINE}
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-sans text-label-md font-medium text-text-primary">
              Explore
            </h2>
            <ul className="space-y-2">
              {FOOTER_EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-sans text-label-md font-medium text-text-primary">
              Legal
            </h2>
            <ul className="space-y-2">
              {FOOTER_LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-sans text-label-md font-medium text-text-primary">
              Connect
            </h2>
            <div className="flex items-center gap-2">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${SITE_NAME} on ${social.label} (opens in a new tab)`}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border-default bg-surface-elevated text-text-primary hover:bg-surface-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-page"
                >
                  {social.icon === "reddit" ? (
                    <RedditIcon className="h-5 w-5" />
                  ) : (
                    <span
                      className="font-mono text-xs font-bold"
                      aria-hidden="true"
                    >
                      {social.glyph}
                    </span>
                  )}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border-muted pt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="font-mono text-caption text-text-muted">
            © 2026 {SITE_NAME}
          </p>
          <ThemeToggle />
        </div>
      </Container>
    </footer>
  );
}
