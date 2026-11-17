"use client";

import * as React from "react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = mounted ? resolvedTheme || theme || "light" : "light";
  const isDark = currentTheme === "dark";

  const handleToggle = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme (currently ${currentTheme})`}
      className="font-mono text-sm inline-flex items-center gap-2 px-3 py-1.5 border rounded-md bg-surface-page text-text-primary border-border-default hover:bg-surface-subtle transition-colors cursor-pointer"
    >
      <span aria-hidden="true">{isDark ? "🌙" : "☀️"}</span>
      <span>{mounted ? (isDark ? "Dark" : "Light") : "Theme"}</span>
    </button>
  );
}
