import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * The prototype's image slot: a flat grey box with a small "Image" tag in the
 * corner. Used anywhere a real image has not been supplied yet, so the layout
 * holds its final shape while the assets are pending.
 *
 * Give it an aspect ratio or explicit height through `className`.
 */
export function ImagePlaceholder({
  label,
  className,
  rounded = "rounded-md",
}: {
  /** What the image will show, for screen readers. Omit for decorative slots. */
  label?: string;
  className?: string;
  rounded?: string;
}) {
  return (
    <div
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn(
        "relative w-full overflow-hidden bg-neutral-200 dark:bg-neutral-700/60",
        rounded,
        className
      )}
    >
      <span
        aria-hidden="true"
        className="absolute bottom-2 left-2.5 font-mono text-[10px] leading-none text-neutral-500 dark:text-neutral-400"
      >
        Image
      </span>
    </div>
  );
}
