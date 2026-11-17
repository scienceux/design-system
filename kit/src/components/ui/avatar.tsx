import * as React from "react";
import Image from "next/image";
import { resolveScreenshot } from "@/lib/screenshots";
import { cn } from "@/lib/utils";

/**
 * A round portrait. `src` is a public path without an extension, resolved at
 * build time; until the file exists a plain grey disc holds the space.
 *
 * The photo is decorative: the person's name always sits beside it in text.
 */
export function Avatar({
  src,
  size,
  className,
}: {
  src: string;
  /** Rendered width and height in pixels. */
  size: number;
  className?: string;
}) {
  const photo = resolveScreenshot(src);
  const shape = cn("shrink-0 rounded-full", className);

  if (!photo) {
    return <span aria-hidden="true" className={cn(shape, "block bg-neutral-200 dark:bg-neutral-800")} />;
  }

  return (
    <Image
      src={photo.src}
      alt=""
      width={size}
      height={size}
      className={cn(shape, "object-cover ring-1 ring-border-subtle")}
    />
  );
}
