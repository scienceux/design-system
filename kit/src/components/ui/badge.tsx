import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary" | "outline" | "mod" | "accent";
}

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  const base =
    "inline-flex items-center gap-1 rounded-full px-3 py-0.5 font-mono text-caption font-medium transition-colors select-none";

  const variants = {
    default: "bg-surface-muted text-text-secondary border border-border-subtle",
    secondary: "bg-action-secondary text-action-secondary-content",
    outline: "border border-border-default text-text-primary bg-transparent",
    mod: "bg-surface-muted text-text-primary border border-border-default font-bold",
    accent: "bg-surface-elevated text-text-primary border border-border-default font-semibold",
  };

  return <span className={cn(base, variants[variant], className)} {...props} />;
}
