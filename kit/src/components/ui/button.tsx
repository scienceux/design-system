import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
}

export const buttonVariants = ({
  variant = "primary",
  size = "md",
  className = "",
}: {
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
} = {}) => {
  // `active:scale-[.98]` gives every button a pressed state (there was none
  // anywhere in the app before). It matters most on touch, where there is no
  // hover and a tap otherwise produced no acknowledgement at all.
  // `ring-offset` detaches the focus ring from the button edge — without it a
  // blue ring drawn directly on a near-black fill reads as a border.
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl font-mono font-medium " +
    "transition-[color,background-color,border-color,transform] duration-150 " +
    "active:scale-[.98] " +
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-page " +
    "focus-visible:ring-offset-2 focus-visible:ring-offset-surface-page " +
    "disabled:pointer-events-none disabled:opacity-50 disabled:active:scale-100 " +
    "[&_svg.lucide-arrow-right]:transition-transform hover:[&_svg.lucide-arrow-right]:translate-x-0.5 " +
    "select-none cursor-pointer";

  const variants = {
    primary:
      "bg-action-primary text-action-primary-content hover:bg-neutral-800 active:bg-neutral-700 dark:hover:bg-neutral-200 dark:active:bg-neutral-300",
    secondary:
      "bg-action-secondary text-action-secondary-content hover:bg-neutral-200 active:bg-neutral-300 dark:hover:bg-neutral-800 dark:active:bg-neutral-700",
    outline:
      "border border-action-outline-border text-action-outline-content bg-transparent hover:bg-surface-muted active:bg-surface-subtle",
  };

  // Heights are fixed by the design contract (design/specs/components/button.md
  // pins the small button at 32px), so the visual box is left alone. Instead
  // `sm` grows an invisible 44px-tall hit area on coarse pointers only, which
  // reaches the enhanced WCAG 2.5.5 target on touch without altering the
  // rendered design or affecting mouse layouts. 32px already clears the AA
  // requirement (2.5.8, 24px) on its own.
  const sizes = {
    sm:
      "h-8 px-3 text-button-sm relative " +
      "pointer-coarse:after:absolute pointer-coarse:after:left-0 pointer-coarse:after:right-0 " +
      "pointer-coarse:after:top-1/2 pointer-coarse:after:h-11 pointer-coarse:after:-translate-y-1/2 " +
      "pointer-coarse:after:content-['']",
    md: "h-12 px-4 text-button-md",
    lg: "h-14 px-5 text-button-lg",
  };

  return cn(base, variants[variant], sizes[size], className);
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={buttonVariants({ variant, size, className })}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
