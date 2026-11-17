import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * The small rectangular capability chip used throughout the service pages
 * ("Scientific communication", "Open Source", "Publications").
 *
 * Deliberately not `Badge`: Badge is a fully-rounded mono pill used for
 * status, while these are square-cornered sans labels that read as
 * categories. Keeping them separate stops one from drifting into the other.
 */
export function Tag({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-border-subtle bg-surface-subtle px-2.5 py-1 font-sans text-body-xs text-text-secondary",
        className
      )}
      {...props}
    />
  );
}

export function TagList({
  items,
  className,
}: {
  items: readonly string[];
  className?: string;
}) {
  if (items.length === 0) return null;
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {items.map((item) => (
        <li key={item}>
          <Tag>{item}</Tag>
        </li>
      ))}
    </ul>
  );
}
