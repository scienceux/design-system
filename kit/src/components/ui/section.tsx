import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Page gutter shared by every section so the vertical rhythm and the left
 * edge stay aligned across pages. Sections own their own vertical padding
 * rather than relying on margins that would collapse unpredictably.
 */
export function Container({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("mx-auto w-full max-w-7xl px-6 sm:px-12 lg:px-20", className)}
      {...props}
    />
  );
}

/**
 * Vertical rhythm for every section on the site, in one place.
 *
 * These are the values from the original design. A tighter set
 * ("py-10 sm:py-12 lg:py-14" with a "py-12 sm:py-14 lg:py-16" hero) was tried
 * and reverted — it read as congested.
 *
 * Worth knowing if they are ever revisited: these are *half* the gap a reader
 * sees, because adjacent sections each pay their own padding, so a boundary
 * between two of them is twice the value below. At lg that is a 192px gap.
 */
export const SECTION_Y = "py-16 sm:py-20 lg:py-24";

/** Hero rhythm, matching the design. */
export const HERO_Y = "py-20 sm:py-24 lg:py-28";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  /** Renders an uppercase mono eyebrow above the heading. */
  overline?: string;
  heading?: React.ReactNode;
  description?: React.ReactNode;
  /** Centre the heading block, as the marketing sections do. */
  centered?: boolean;
  headingId?: string;
}

export function Section({
  overline,
  heading,
  description,
  centered = false,
  headingId,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      aria-labelledby={heading && headingId ? headingId : undefined}
      className={cn(SECTION_Y, className)}
      {...props}
    >
      <Container>
        {(overline || heading || description) && (
          <div
            className={cn(
              "mb-10 sm:mb-12",
              centered && "mx-auto max-w-2xl text-center"
            )}
          >
            {overline && (
              <p className="mb-3 font-mono text-overline uppercase tracking-wider text-text-muted">
                {overline}
              </p>
            )}
            {heading && (
              <h2
                id={headingId}
                className="font-serif text-h2 font-medium text-text-primary text-balance"
              >
                {heading}
              </h2>
            )}
            {description && (
              <p
                className={cn(
                  "mt-4 font-sans text-body-md text-text-body",
                  centered ? "mx-auto max-w-xl" : "max-w-2xl"
                )}
              >
                {description}
              </p>
            )}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
