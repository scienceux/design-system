import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement>;

/**
 * A native `<select>` styled to match Input.
 *
 * Native rather than a custom listbox on purpose: the OS picker is already
 * accessible, works on touch, and needs no JavaScript. The chevron is drawn
 * as a sibling with `pointer-events-none` so clicks still reach the control,
 * and `appearance-none` removes the platform arrow that would otherwise sit
 * behind it.
 */
export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div className="relative">
        <select
          ref={ref}
          className={cn(
            "flex h-[50px] w-full appearance-none rounded-lg border border-border-default bg-surface-elevated px-4 py-2 pr-10 font-sans text-body-md text-text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-page disabled:cursor-not-allowed disabled:opacity-50",
            // An unselected placeholder option should read as muted, the way a
            // text input's placeholder does.
            "invalid:text-text-muted",
            className
          )}
          {...props}
        >
          {children}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
        />
      </div>
    );
  }
);
Select.displayName = "Select";
